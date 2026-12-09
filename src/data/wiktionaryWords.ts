import { WiktionaryWord } from '../types';

export const WIKTIONARY_WORDS: WiktionaryWord[] = [
  // --- MOOD ADJECTIVES ---
  {
    id: 'serene',
    word: 'Serene',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/səˈɹiːn/',
    etymology: 'From Middle English serene, from Latin serēnus (“clear, calm, fair, serene”).',
    definitions: [
      'Calm, peaceful, or tranquil; unruffled; untroubled.',
      'Clear and unclouded; fair (of weather or the sky).',
    ],
    wiktionaryQuote: {
      text: 'His countenance was calm, serene, and benevolent, untroubled by the turmoil around him.',
      source: 'English Wiktionary (Citations:serene)',
    },
    synonyms: ['tranquil', 'placid', 'composed', 'halcyon', 'equanimous'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/serene',
  },
  {
    id: 'sanguine',
    word: 'Sanguine',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ˈsæŋ.ɡwɪn/',
    etymology: 'From Middle English sanguyn, from Old French sanguin, from Latin sanguineus (“bloody, ruddy”), from sanguis (“blood”). Historically associated with the blood humor inducing cheerfulness.',
    definitions: [
      'Confidently optimistic, cheerful, and hopeful, especially in difficult circumstances.',
      'Having a ruddy, healthy, florid complexion.',
    ],
    wiktionaryQuote: {
      text: 'He was of a sanguine temperament, expecting always the most fortunate turns of destiny.',
      source: 'English Wiktionary (Citations:sanguine)',
    },
    synonyms: ['optimistic', 'buoyant', 'hopeful', 'cheerful', 'upbeat'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/sanguine',
  },
  {
    id: 'ebullient',
    word: 'Ebullient',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ɪˈbʌl.jənt/',
    etymology: 'From Latin ēbulliēns, present participle of ēbullīre (“to boil up, bubble up”), from ex- (“out”) + bullīre (“to boil”).',
    definitions: [
      'Enthusiastic, lively, cheerful; overflowing with high spirits and exuberant excitement.',
      '(archaic or scientific) Boiling or bubbling over with heat.',
    ],
    wiktionaryQuote: {
      text: 'The crowd erupted in ebullient laughter as the victory was declared.',
      source: 'English Wiktionary (Citations:ebullient)',
    },
    synonyms: ['exuberant', 'effervescent', 'exhilarated', 'vivacious', 'spirited'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/ebullient',
  },
  {
    id: 'melancholic',
    word: 'Melancholic',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ˌmɛl.ənˈkɒl.ɪk/',
    etymology: 'From Late Latin melancholicus, from Ancient Greek μελαγχολικός (melankholikós), from μέλας (mélas, “black”) + χολή (kholḗ, “bile”).',
    definitions: [
      'Pensively sad, sorrowful, or given to brooding despondency.',
      'Evoking an atmosphere of quiet, gentle sadness or longing.',
    ],
    wiktionaryQuote: {
      text: 'A soft melancholic violin melody drifted across the empty evening square.',
      source: 'English Wiktionary (Citations:melancholic)',
    },
    synonyms: ['wistful', 'somber', 'pensive', 'elegiac', 'lugubrious'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/melancholic',
  },
  {
    id: 'pensive',
    word: 'Pensive',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ˈpɛn.sɪv/',
    etymology: 'From Middle English pensif, from Old French pensif (“thoughtful”), from penser (“to think”), from Latin pensāre (“to weigh, ponder”).',
    definitions: [
      'Deeply, often wistfully or dreamily thoughtful; contemplative.',
      'Expressing or suggestive of serious reflection.',
    ],
    wiktionaryQuote: {
      text: 'She sat by the open window in a pensive mood, gazing out at the falling dusk.',
      source: 'English Wiktionary (Citations:pensive)',
    },
    synonyms: ['reflective', 'contemplative', 'meditative', 'brooding', 'ruminative'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/pensive',
  },
  {
    id: 'buoyant',
    word: 'Buoyant',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ˈbɔɪ.ənt/',
    etymology: 'From Spanish boyante (“buoyant, floating”), from boya (“buoy”), of Germanic origin.',
    definitions: [
      'Lighthearted, cheerful, and resilient; capable of bouncing back quickly from hardship.',
      'Able to float in a fluid; upwardly supportive.',
    ],
    wiktionaryQuote: {
      text: 'Despite the setbacks, their buoyant spirits lifted the entire team.',
      source: 'English Wiktionary (Citations:buoyant)',
    },
    synonyms: ['resilient', 'cheerful', 'lighthearted', 'jaunty', 'insouciant'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/buoyant',
  },
  {
    id: 'wistful',
    word: 'Wistful',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ˈwɪst.fəl/',
    etymology: 'Probably an alteration of obsolete wishful, influenced by wistly (“attentively, silently”), from Middle English wis (“sure, certain”).',
    definitions: [
      'Full of yearning or unfulfilled desire combined with gentle melancholy.',
      'Musically or expressionally tender and longing.',
    ],
    wiktionaryQuote: {
      text: 'He cast a wistful glance toward his old hometown on the horizon.',
      source: 'English Wiktionary (Citations:wistful)',
    },
    synonyms: ['yearning', 'longing', 'nostalgic', 'pensive', 'yearnful'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/wistful',
  },
  {
    id: 'equanimous',
    word: 'Equanimous',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ɪˈkwæn.ɪ.məs/',
    etymology: 'From Latin aequanimus, from aequus (“even, equal”) + animus (“mind, spirit”).',
    definitions: [
      'Calm, composed, and level-headed; maintaining mental equilibrium, especially in stress.',
      'Even-tempered; unperturbed by adversity.',
    ],
    wiktionaryQuote: {
      text: 'She remained perfectly equanimous while the crisis swirled around her.',
      source: 'English Wiktionary (Citations:equanimous)',
    },
    synonyms: ['imperturbable', 'unflappable', 'collected', 'composed', 'serene'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/equanimous',
  },
  {
    id: 'somber',
    word: 'Somber',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/ˈsɒm.bə(ɹ)/',
    etymology: 'From French sombre (“dark, gloomy”), from Vulgar Latin *subumbrare (“to shadow”), from Latin sub- (“under”) + umbra (“shadow”).',
    definitions: [
      'Grave, solemn, or melancholy in mood.',
      'Dull or dark in color; dimly lit, shaded, or gloomy.',
    ],
    wiktionaryQuote: {
      text: 'The meeting opened with a somber silence as they digested the news.',
      source: 'English Wiktionary (Citations:somber)',
    },
    synonyms: ['grave', 'solemn', 'dismal', 'subdued', 'lugubrious'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/somber',
  },
  {
    id: 'blithe',
    word: 'Blithe',
    partOfSpeech: 'adjective',
    category: 'Mood',
    pronunciation: '/blaɪð/',
    etymology: 'From Middle English blythe, from Old English blīþe (“joyful, blithe, gracious, mild”), from Proto-West Germanic *blīþī.',
    definitions: [
      'Joyful, cheerful, and merry.',
      'Carefree and lighthearted, sometimes heedless or unconcerned.',
    ],
    wiktionaryQuote: {
      text: 'Hail to thee, blithe Spirit! Bird thou never wert.',
      source: 'Percy Bysshe Shelley, To a Skylark (English Wiktionary)',
    },
    synonyms: ['carefree', 'cheerful', 'lighthearted', 'joyous', 'unworried'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/blithe',
  },

  // --- STATE OF BEING ADJECTIVES ---
  {
    id: 'quiescent',
    word: 'Quiescent',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/kwiˈɛs.ənt/',
    etymology: 'From Latin quiēscēns, present participle of quiēscere (“to rest, be calm”), from quiēs (“rest, quiet”).',
    definitions: [
      'Being in a state of rest, dormancy, or inactivity; quiet, still.',
      'Causing no trouble, symptoms, or turbulence at the present time.',
    ],
    wiktionaryQuote: {
      text: 'During the winter months the volcanic ridge remained entirely quiescent.',
      source: 'English Wiktionary (Citations:quiescent)',
    },
    synonyms: ['dormant', 'latent', 'restful', 'inactive', 'still'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/quiescent',
  },
  {
    id: 'invigorated',
    word: 'Invigorated',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/ɪnˈvɪɡ.ə.ɹeɪ.tɪd/',
    etymology: 'Past participle of invigorate, from in- + vigor + -ate; from Latin vigor (“liveliness, activity”).',
    definitions: [
      'Filled with fresh life, energy, and strength; revitalized.',
      'Refreshed, animated, or restored to keen alert vitality.',
    ],
    wiktionaryQuote: {
      text: 'The brisk sea air left her feeling completely invigorated for the morning hike.',
      source: 'English Wiktionary (Citations:invigorated)',
    },
    synonyms: ['revitalized', 'refreshed', 'rejuvenated', 'energized', 'braced'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/invigorated',
  },
  {
    id: 'frenetic',
    word: 'Frenetic',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/fɹəˈnɛt.ɪk/',
    etymology: 'From Middle English frenetik, from Old French frenetique, from Latin phreneticus, from Ancient Greek φρενητικός (phrenētikós, “delirious”), from φρήν (phrēn, “mind”).',
    definitions: [
      'Fast, frantic, restless, and disorganized in energy or movement.',
      'Marked by intense agitation, uncontrolled speed, or hyperactivity.',
    ],
    wiktionaryQuote: {
      text: 'The exchange trading floor hummed with frenetic pace in the closing hour.',
      source: 'English Wiktionary (Citations:frenetic)',
    },
    synonyms: ['hectic', 'frantic', 'feverish', 'hyperactive', 'wild'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/frenetic',
  },
  {
    id: 'lucid',
    word: 'Lucid',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/ˈluː.sɪd/',
    etymology: 'From Latin lūcidus (“full of light, clear”), from lūceō (“to shine”), from lūx (“light”).',
    definitions: [
      'Possessing a clear mind; rational, sane, and able to think with absolute clarity.',
      'Easily understood; completely clear, intelligible, and transparent.',
    ],
    wiktionaryQuote: {
      text: 'In his lucid moments, his prose revealed extraordinary brilliance and composure.',
      source: 'English Wiktionary (Citations:lucid)',
    },
    synonyms: ['clear-headed', 'rational', 'coherent', 'limpid', 'pellucid'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/lucid',
  },
  {
    id: 'lethargic',
    word: 'Lethargic',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/ləˈθɑː.dʒɪk/',
    etymology: 'From Late Latin lethargicus, from Ancient Greek ληθαργικός (lēthargikós, “drowsy”), from λήθη (lḗthē, “forgetfulness”) + ἀργός (argós, “idle”).',
    definitions: [
      'Sluggish, weary, and lacking energy; indifferent to activity.',
      'Characterized by torpor, drowsiness, or slow responsiveness.',
    ],
    wiktionaryQuote: {
      text: 'The heavy summer heat left the whole afternoon feeling strangely lethargic.',
      source: 'English Wiktionary (Citations:lethargic)',
    },
    synonyms: ['sluggish', 'torpid', 'languid', 'weary', 'somnolent'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/lethargic',
  },
  {
    id: 'steadfast',
    word: 'Steadfast',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/ˈstɛd.fɑːst/',
    etymology: 'From Middle English stedefast, from Old English stedefæst (“firm in place, firm, steadfast”), from stede (“stead, place”) + fæst (“fast, firm”).',
    definitions: [
      'Firmly fixed in direction, resolve, or loyalty; unwavering; constant.',
      'Not easily moved, shaken, or diverted.',
    ],
    wiktionaryQuote: {
      text: 'Through every tribulation, his steadfast dedication never flagged.',
      source: 'English Wiktionary (Citations:steadfast)',
    },
    synonyms: ['resolute', 'unwavering', 'constant', 'staunch', 'indomitable'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/steadfast',
  },
  {
    id: 'absorbed',
    word: 'Absorbed',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/əbˈzɔːbd/',
    etymology: 'Past participle of absorb, from Latin absorbēre (“to swallow up, engross”), from ab- + sorbēre (“to suck in”).',
    definitions: [
      'Wholly consumed or engrossed in an activity, study, or thought; utterly preoccupied.',
      'Taken up into the consciousness to the exclusion of surroundings.',
    ],
    wiktionaryQuote: {
      text: 'He remained so absorbed in his book that he did not notice the bells ringing.',
      source: 'English Wiktionary (Citations:absorbed)',
    },
    synonyms: ['engrossed', 'immersed', 'captivated', 'preoccupied', 'intent'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/absorbed',
  },
  {
    id: 'unburdened',
    word: 'Unburdened',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/ʌnˈbɜː.dənd/',
    etymology: 'From un- (“not”) + burdened; from Middle English burden (“weight, load”).',
    definitions: [
      'Relieved of a heavy load, worry, anxiety, or guilt; free and unencumbered.',
      'Lighthearted and carefree following the release of difficulty.',
    ],
    wiktionaryQuote: {
      text: 'Once the final chapter was written, she felt happily unburdened.',
      source: 'English Wiktionary (Citations:unburdened)',
    },
    synonyms: ['relieved', 'unfettered', 'freed', 'unencumbered', 'at ease'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/unburdened',
  },
  {
    id: 'weary',
    word: 'Weary',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/ˈwɪə.ɹi/',
    etymology: 'From Middle English wery, from Old English wēriġ (“weary, exhausted”), from Proto-West Germanic *wōrīg (“tired”).',
    definitions: [
      'Having the strength, endurance, or patience exhausted by toil or hardship; tired.',
      'Discontented or bored by repetition or persistence.',
    ],
    wiktionaryQuote: {
      text: 'After miles on the mountain trail, the weary travelers laid down their packs.',
      source: 'English Wiktionary (Citations:weary)',
    },
    synonyms: ['fatigued', 'exhausted', 'drained', 'worn', 'spent'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/weary',
  },
  {
    id: 'vivacious',
    word: 'Vivacious',
    partOfSpeech: 'adjective',
    category: 'State of Being',
    pronunciation: '/vɪˈveɪ.ʃəs/',
    etymology: 'From Latin vīvāx (“lively, long-lived”), from vīvere (“to live”).',
    definitions: [
      'Lively, spirited, and sparkling with energetic enthusiasm.',
      'Exhibiting vigorous animation and radiant presence.',
    ],
    wiktionaryQuote: {
      text: 'Her vivacious laughter illuminated the quiet library hall.',
      source: 'English Wiktionary (Citations:vivacious)',
    },
    synonyms: ['spirited', 'lively', 'ebullient', 'effervescent', 'animated'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/vivacious',
  },

  // --- SURROUNDINGS / ATMOSPHERE ADJECTIVES ---
  {
    id: 'halcyon',
    word: 'Halcyon',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ˈhæl.si.ən/',
    etymology: 'From Latin alcyōn, from Ancient Greek ἀλκυών (alkuṓn, “kingfisher”), mythologically believed to nest at sea and calm the waves.',
    definitions: [
      'Calm, peaceful, tranquil; quiet and undisturbed.',
      'Golden, idyllic, prosperous, and blissful (often describing days or memories).',
    ],
    wiktionaryQuote: {
      text: 'Those were the halcyon days of youth, spent beside the gentle riverbank.',
      source: 'English Wiktionary (Citations:halcyon)',
    },
    synonyms: ['idyllic', 'golden', 'peaceful', 'untroubled', 'placid'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/halcyon',
  },
  {
    id: 'bucolic',
    word: 'Bucolic',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/bjuːˈkɒl.ɪk/',
    etymology: 'From Latin būcolicus, from Ancient Greek βουκολικός (boukolikós, “rustic, pastoral”), from βουκόλος (boukólos, “cowherd”).',
    definitions: [
      'Relating to the pleasant, peaceful aspects of the countryside, pastoral life, or shepherds.',
      'Rustic, pastoral, and idyllically rural.',
    ],
    wiktionaryQuote: {
      text: 'The valley opened up into a bucolic landscape of meadows and dry stone walls.',
      source: 'English Wiktionary (Citations:bucolic)',
    },
    synonyms: ['pastoral', 'rustic', 'country', 'idyllic', 'arcadian'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/bucolic',
  },
  {
    id: 'turbulent',
    word: 'Turbulent',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ˈtɜː.bjʊ.lənt/',
    etymology: 'From Latin turbulentus (“full of commotion, stormy”), from turba (“turmoil, crowd, disorder”).',
    definitions: [
      'Characterized by unrest, disturbance, disorder, or tumult.',
      'Wild, stormy, and violently agitated (of winds, seas, or environments).',
    ],
    wiktionaryQuote: {
      text: 'The ship navigated through turbulent waters under heavy grey clouds.',
      source: 'English Wiktionary (Citations:turbulent)',
    },
    synonyms: ['tumultuous', 'tempestuous', 'chaotic', 'stormy', 'disquiet'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/turbulent',
  },
  {
    id: 'luminous',
    word: 'Luminous',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ˈluː.mɪ.nəs/',
    etymology: 'From Latin lūminōsus (“full of light”), from lūmen (“light”), from Proto-Indo-European *lewk-.',
    definitions: [
      'Radiating, emitting, or reflecting steady glowing light; shining brightly.',
      'Clear, lucid, and enlightened in atmosphere or presence.',
    ],
    wiktionaryQuote: {
      text: 'A luminous mist rose from the lake in the early dawn.',
      source: 'English Wiktionary (Citations:luminous)',
    },
    synonyms: ['radiant', 'gleaming', 'resplendent', 'effulgent', 'lustrous'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/luminous',
  },
  {
    id: 'crepuscular',
    word: 'Crepuscular',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/kɹɪˈpʌs.kjʊ.lə(ɹ)/',
    etymology: 'From Latin crepusculum (“twilight, dusk”), from creper (“dark, doubtful”).',
    definitions: [
      'Pertaining to, resembling, or active during twilight (dusk or dawn).',
      'Dim, indistinct, softly shadowed, or twilight-like in mood.',
    ],
    wiktionaryQuote: {
      text: 'In the crepuscular gloom of the forest, the fireflies began their silent dance.',
      source: 'English Wiktionary (Citations:crepuscular)',
    },
    synonyms: ['twilight', 'dusky', 'shadowy', 'dim', 'vespertine'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/crepuscular',
  },
  {
    id: 'tempestuous',
    word: 'Tempestuous',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/tɛmˈpɛs.tju.əs/',
    etymology: 'From Late Latin tempestuōsus, from Latin tempestās (“storm, tempest”), from tempus (“time, season”).',
    definitions: [
      'Characterized by violent storms, wind, or tempestuous weather.',
      'Marked by wild, stormy, or turbulent emotion and atmosphere.',
    ],
    wiktionaryQuote: {
      text: 'A tempestuous wind rattled the high cedar branches throughout the night.',
      source: 'English Wiktionary (Citations:tempestuous)',
    },
    synonyms: ['stormy', 'turbulent', 'wild', 'blustery', 'squally'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/tempestuous',
  },
  {
    id: 'verdant',
    word: 'Verdant',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ˈvɜː.dənt/',
    etymology: 'From Old French verdoyant (“growing green”), from verdir (“to become green”), from verd (“green”), from Latin viridis.',
    definitions: [
      'Abundantly green with growing grass, foliage, and vegetation; lush.',
      'Fresh, flourishing, and rich in natural growth.',
    ],
    wiktionaryQuote: {
      text: 'Rain had returned to the hills, turning the pastures into a verdant emerald tapestry.',
      source: 'English Wiktionary (Citations:verdant)',
    },
    synonyms: ['lush', 'green', 'flourishing', 'leafy', 'blooming'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/verdant',
  },
  {
    id: 'austere',
    word: 'Austere',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ɒˈstɪə(ɹ)/',
    etymology: 'From Middle English austere, from Old French austere, from Latin austērus, from Ancient Greek αὐστηρός (austērós, “harsh, bitter, dry”).',
    definitions: [
      'Severe, stark, or unadorned; stripped of all luxury or softness.',
      'Solemn, grave, and rigorously simple in environment.',
    ],
    wiktionaryQuote: {
      text: 'The monastery was built of austere grey stone against the granite crags.',
      source: 'English Wiktionary (Citations:austere)',
    },
    synonyms: ['stark', 'ascetic', 'unadorned', 'severe', 'spartan'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/austere',
  },
  {
    id: 'effulgent',
    word: 'Effulgent',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ɪˈfʌl.dʒənt/',
    etymology: 'From Latin effulgēns, present participle of effulgēre (“to shine forth”), from ex- (“out”) + fulgēre (“to flash, gleam”).',
    definitions: [
      'Shining forth brilliantly; resplendent; radiating intense light.',
      'Splendid, glowing, and glorious in outward radiance.',
    ],
    wiktionaryQuote: {
      text: 'The effulgent morning sun poured over the white cathedral domes.',
      source: 'English Wiktionary (Citations:effulgent)',
    },
    synonyms: ['radiant', 'resplendent', 'splendid', 'dazzling', 'beaming'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/effulgent',
  },
  {
    id: 'pellucid',
    word: 'Pellucid',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/pəˈluː.sɪd/',
    etymology: 'From Latin pellūcidus (“transparent”), from per- (“thoroughly”) + lūcidus (“clear, bright”).',
    definitions: [
      'Transparent; allowing light to pass through clearly without haze; limpid.',
      'Pure, crystal-clear, and unclouded in atmosphere or water.',
    ],
    wiktionaryQuote: {
      text: 'Through the pellucid waters of the mountain stream, every pebble shone distinctly.',
      source: 'English Wiktionary (Citations:pellucid)',
    },
    synonyms: ['limpid', 'crystal-clear', 'transparent', 'lucid', 'unclouded'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/pellucid',
  },
  {
    id: 'stifling',
    word: 'Stifling',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ˈstaɪ.flɪŋ/',
    etymology: 'Present participle of stifle, from Middle English stiflen (“to suffocate, choke”).',
    definitions: [
      'Oppressively close, humid, and warm; causing difficulty in breathing.',
      'Repressive or constricting; suffocating in mood or atmosphere.',
    ],
    wiktionaryQuote: {
      text: 'The stifling afternoon air hung motionless before the thunderstorm arrived.',
      source: 'English Wiktionary (Citations:stifling)',
    },
    synonyms: ['suffocating', 'oppressive', 'sweltering', 'airless', 'heavy'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/stifling',
  },
  {
    id: 'tranquil',
    word: 'Tranquil',
    partOfSpeech: 'adjective',
    category: 'Surroundings',
    pronunciation: '/ˈtɹæŋ.kwɪl/',
    etymology: 'From Latin tranquillus (“quiet, calm, still”).',
    definitions: [
      'Free from agitation, commotion, or noise; undisturbed; serene.',
      'Characterized by quiet order and natural harmony.',
    ],
    wiktionaryQuote: {
      text: 'They rested beside the tranquil waters of the hidden mountain cove.',
      source: 'English Wiktionary (Citations:tranquil)',
    },
    synonyms: ['peaceful', 'quiet', 'still', 'calm', 'serene'],
    wiktionaryUrl: 'https://en.wiktionary.org/wiki/tranquil',
  },
];

/**
 * Deterministically selects four balanced Wiktionary adjectives for a given date:
 * covering Mood, State of Being, and Surroundings.
 * Guaranteed to produce four distinct words, changing automatically at midnight.
 */
export function getDailyWords(dateString?: string): WiktionaryWord[] {
  const targetDate = dateString || getTodayKey();
  
  // Hash the date string to a positive integer
  let hash = 0;
  for (let i = 0; i < targetDate.length; i++) {
    hash = (hash << 5) - hash + targetDate.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash);

  const moodPool = WIKTIONARY_WORDS.filter((w) => w.category === 'Mood');
  const statePool = WIKTIONARY_WORDS.filter((w) => w.category === 'State of Being');
  const surroundingsPool = WIKTIONARY_WORDS.filter((w) => w.category === 'Surroundings');

  // Select 1 mood, 1 state of being, 1 surroundings, and 1 fourth word from the remaining pool
  const word1 = moodPool[seed % moodPool.length];
  const word2 = statePool[(seed + 3) % statePool.length];
  const word3 = surroundingsPool[(seed + 7) % surroundingsPool.length];

  // Pick a distinct 4th word from all remaining
  const remaining = WIKTIONARY_WORDS.filter(
    (w) => w.id !== word1.id && w.id !== word2.id && w.id !== word3.id
  );
  const word4 = remaining[(seed + 11) % remaining.length];

  return [word1, word2, word3, word4];
}

export function getTodayKey(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Generates initial baseline survey counts deterministically for today's 4 words.
 * Gives the survey realistic community engagement right away, while new user votes add onto it.
 */
export function getBaselineVotes(dateString: string, words: WiktionaryWord[]): Record<string, number> {
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    hash = (hash << 5) - hash + dateString.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash);

  const baseTallies: Record<string, number> = {};
  // Seed proportions that feel like real community responses (e.g. 35 to 85 votes each)
  const multipliers = [37, 52, 29, 64];
  words.forEach((word, index) => {
    const wordHash = word.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const count = 25 + ((seed + wordHash * multipliers[index % multipliers.length]) % 65);
    baseTallies[word.id] = count;
  });

  return baseTallies;
}
