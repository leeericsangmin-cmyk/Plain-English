import { Author, GrammaticalStyle } from '../types';

/**
 * Returns a stable, deterministic integer hash based on the current calendar date (YYYY-MM-DD).
 * Ensures that the selection stays constant throughout the day, and automatically refreshes at midnight.
 */
function getDailyDateHash(seedModifier = 0): number {
  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}-${seedModifier}`;
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash << 5) - hash + dateKey.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getAuthorOfTheDay(authors: Author[]): Author {
  if (!authors || authors.length === 0) {
    throw new Error('No authors available');
  }
  const hash = getDailyDateHash(101);
  const index = hash % authors.length;
  return authors[index];
}

export function getStyleOfTheDay(styles: GrammaticalStyle[]): GrammaticalStyle {
  if (!styles || styles.length === 0) {
    throw new Error('No styles available');
  }
  const hash = getDailyDateHash(777);
  const index = hash % styles.length;
  return styles[index];
}

export function getFormattedToday(): string {
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date().toLocaleDateString(undefined, options);
}
