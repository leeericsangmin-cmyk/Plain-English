import { Author, GrammaticalStyle, StyleCategory } from '../types';
import { AUTHORS, AUTHORS_BY_ID } from '../data/authors';
import { GRAMMATICAL_STYLES } from '../data/grammaticalStyles';

export interface StyleAuthorOccurrence {
  author: Author;
  rankInAuthor: number; // 1 to 10
  frequencyScore: number;
  syntacticRole: string;
}

// Inverted index mapping each style ID to the authors who use it, sorted by rank and score
const STYLE_TO_AUTHORS_MAP = new Map<string, StyleAuthorOccurrence[]>();

GRAMMATICAL_STYLES.forEach((style) => {
  const occurrences: StyleAuthorOccurrence[] = [];

  AUTHORS.forEach((author) => {
    const usage = author.topStyles.find((s) => s.styleId === style.id);
    if (usage) {
      occurrences.push({
        author,
        rankInAuthor: usage.rank,
        frequencyScore: usage.frequencyScore,
        syntacticRole: usage.syntacticRole,
      });
    }
  });

  // Sort by highest prominence: lowest rank number first (rank 1 before rank 10), then highest frequencyScore
  occurrences.sort((a, b) => {
    if (a.rankInAuthor !== b.rankInAuthor) {
      return a.rankInAuthor - b.rankInAuthor;
    }
    return b.frequencyScore - a.frequencyScore;
  });

  STYLE_TO_AUTHORS_MAP.set(style.id, occurrences);
});

export function getTopAuthorsForStyle(styleId: string): StyleAuthorOccurrence[] {
  return STYLE_TO_AUTHORS_MAP.get(styleId) || [];
}

export function getStyleById(styleId: string): GrammaticalStyle | undefined {
  return GRAMMATICAL_STYLES.find((s) => s.id === styleId);
}

export function getAuthorById(authorId: string): Author | undefined {
  return AUTHORS_BY_ID.get(authorId);
}

export function getAllCategories(): StyleCategory[] {
  const set = new Set<StyleCategory>();
  GRAMMATICAL_STYLES.forEach((s) => set.add(s.category));
  return Array.from(set);
}

export function compareAuthors(authorAId: string, authorBId: string) {
  const authorA = getAuthorById(authorAId);
  const authorB = getAuthorById(authorBId);

  if (!authorA || !authorB) return null;

  const sharedStyles = authorA.topStyles.filter((styleA) =>
    authorB.topStyles.some((styleB) => styleB.styleId === styleA.styleId)
  );

  return {
    authorA,
    authorB,
    sharedStyles: sharedStyles.map((sA) => {
      const sB = authorB.topStyles.find((s) => s.styleId === sA.styleId)!;
      return {
        styleId: sA.styleId,
        styleName: sA.styleName,
        authorARank: sA.rank,
        authorAScore: sA.frequencyScore,
        authorBRank: sB.rank,
        authorBScore: sB.frequencyScore,
      };
    }),
  };
}
