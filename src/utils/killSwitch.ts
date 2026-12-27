export type KillSwitchStatus =
  | 'checking'
  | 'active'
  | 'offline_locked'
  | 'auth_refresh_required'
  | 'temporary_unavailable'
  | 'decommissioned';

export interface KillSwitchResult {
  status: Exclude<KillSwitchStatus, 'checking'>;
}

type ProbeOutcome =
  | { kind: 'active' }
  | { kind: 'offline' }
  | { kind: 'auth_refresh_required' }
  | { kind: 'explicit_decommissioned' }
  | { kind: 'gone_or_missing' }
  | { kind: 'transient' };

const HEALTH_TIMEOUT_MS = 15_000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function probeSingleEndpoint(url: string): Promise<ProbeOutcome> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { kind: 'offline' };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      redirect: 'manual',
      credentials: 'same-origin',
      signal: controller.signal,
    });

    // Redirect (3xx / opaqueredirect) or 401/403 requires session/auth refresh — never wipe storage
    if (
      response.type === 'opaqueredirect' ||
      (response.status >= 300 && response.status < 400) ||
      response.status === 401 ||
      response.status === 403
    ) {
      return { kind: 'auth_refresh_required' };
    }

    // 404 or 410: check if explicit decommissioned JSON, otherwise require confirmation retry
    if (response.status === 404 || response.status === 410) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        try {
          const data = await response.json();
          if (data?.status === 'decommissioned') {
            return { kind: 'explicit_decommissioned' };
          }
        } catch {
          // Fall through to gone_or_missing confirmation path
        }
      }
      return { kind: 'gone_or_missing' };
    }

    // 5xx server wake-up or temporary server fault
    if (response.status >= 500) {
      return { kind: 'transient' };
    }

    // 2xx: verify valid JSON response (guard against HTML wake-up or proxy splash pages)
    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        return { kind: 'transient' };
      }

      try {
        const data = await response.json();
        if (data?.status === 'decommissioned') {
          return { kind: 'explicit_decommissioned' };
        }
        if (data?.status === 'ok') {
          return { kind: 'active' };
        }
        return { kind: 'transient' };
      } catch {
        return { kind: 'transient' };
      }
    }

    return { kind: 'transient' };
  } catch {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return { kind: 'offline' };
    }
    return { kind: 'transient' };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

let useStaticHealthFallback = false;

async function probeHealthOnce(): Promise<ProbeOutcome> {
  if (useStaticHealthFallback) {
    return probeSingleEndpoint('./health.json');
  }

  const primary = await probeSingleEndpoint('/api/health');

  // On static hosts (e.g., GitHub Pages) there is no /api server, so /api/health returns 404.
  // Fall back to static ./health.json so both active state and decommission still work cleanly.
  if (primary.kind === 'gone_or_missing') {
    const staticCheck = await probeSingleEndpoint('./health.json');
    if (staticCheck.kind === 'active' || staticCheck.kind === 'explicit_decommissioned') {
      useStaticHealthFallback = true;
    }
    return staticCheck;
  }

  return primary;
}

export async function executeSelfDestruct(): Promise<void> {
  // 1. Unregister all service workers
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((reg) => reg.unregister().catch(() => false)));
    } catch {
      // Ignore cleanup errors
    }
  }

  // 2. Delete all Cache Storage entries
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((name) => caches.delete(name).catch(() => false)));
    } catch {
      // Ignore cleanup errors
    }
  }

  // 3. Clear localStorage and sessionStorage
  try {
    window.localStorage.clear();
  } catch {
    // Ignore storage access errors
  }

  try {
    window.sessionStorage.clear();
  } catch {
    // Ignore storage access errors
  }
}

async function confirmDecommission(): Promise<KillSwitchResult> {
  await sleep(1500);
  const confirmProbe = await probeHealthOnce();

  if (
    confirmProbe.kind === 'gone_or_missing' ||
    confirmProbe.kind === 'explicit_decommissioned'
  ) {
    await executeSelfDestruct();
    return { status: 'decommissioned' };
  }

  if (confirmProbe.kind === 'active') return { status: 'active' };
  if (confirmProbe.kind === 'offline') return { status: 'offline_locked' };
  if (confirmProbe.kind === 'auth_refresh_required') return { status: 'auth_refresh_required' };
  return { status: 'temporary_unavailable' };
}

/**
 * Safely verifies app availability against GET /api/health without false alarms.
 * Temporary network outages, 5xx cold-starts, redirects, and offline states never wipe user data.
 */
export async function checkKillSwitch(): Promise<KillSwitchResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { status: 'offline_locked' };
  }

  const first = await probeHealthOnce();

  if (first.kind === 'active') return { status: 'active' };
  if (first.kind === 'offline') return { status: 'offline_locked' };
  if (first.kind === 'auth_refresh_required') return { status: 'auth_refresh_required' };

  if (first.kind === 'explicit_decommissioned') {
    await executeSelfDestruct();
    return { status: 'decommissioned' };
  }

  if (first.kind === 'gone_or_missing') {
    return confirmDecommission();
  }

  // Transient error (5xx, HTML wake-up page, timeout while online):
  // retry twice (1,500 ms and 3,000 ms) before reporting temporary_unavailable
  const retryDelays = [1500, 3000];
  for (const delayMs of retryDelays) {
    await sleep(delayMs);
    const retry = await probeHealthOnce();

    if (retry.kind === 'active') return { status: 'active' };
    if (retry.kind === 'offline') return { status: 'offline_locked' };
    if (retry.kind === 'auth_refresh_required') return { status: 'auth_refresh_required' };
    if (retry.kind === 'explicit_decommissioned') {
      await executeSelfDestruct();
      return { status: 'decommissioned' };
    }
    if (retry.kind === 'gone_or_missing') {
      return confirmDecommission();
    }
  }

  return { status: 'temporary_unavailable' };
}

let swRegistered = false;

/**
 * Registers the offline-first service worker (./sw.js) in production builds.
 * In development mode, unregisters any stale service workers and clears old dev caches
 * so live edits are always visible immediately.
 */
export async function registerServiceWorker(): Promise<void> {
  if (swRegistered) return;
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

  if (import.meta.env.DEV) {
    swRegistered = true;
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      const hadController = Boolean(navigator.serviceWorker.controller);
      await Promise.all(registrations.map((reg) => reg.unregister().catch(() => false)));
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name).catch(() => false)));
      }
      if (hadController && !window.sessionStorage.getItem('syntaxis_dev_sw_cleared')) {
        window.sessionStorage.setItem('syntaxis_dev_sw_cleared', '1');
        window.location.reload();
      }
    } catch {
      // Non-fatal in restricted preview environments
    }
    return;
  }

  try {
    const hadController = Boolean(navigator.serviceWorker.controller);
    if (hadController) {
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloaded) return;
        reloaded = true;
        window.location.reload();
      });
    }

    const registration = await navigator.serviceWorker.register('./sw.js', {
      scope: './',
      updateViaCache: 'none',
    });
    void registration.update().catch(() => undefined);
    swRegistered = true;
  } catch {
    // Non-fatal in unsupported/restricted preview environments
  }
}
