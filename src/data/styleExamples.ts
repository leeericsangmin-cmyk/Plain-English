import { StyleExampleSentence } from '../types';
import { STYLE_EXAMPLES_PART1 } from './styleExamplesPart1';
import { STYLE_EXAMPLES_PART2 } from './styleExamplesPart2';

export const STYLE_EXAMPLES: Record<string, StyleExampleSentence[]> = {
  ...STYLE_EXAMPLES_PART1,
  ...STYLE_EXAMPLES_PART2,
};

export function getExamplesForStyle(styleId: string): StyleExampleSentence[] {
  const list = STYLE_EXAMPLES[styleId];
  if (list && list.length > 0) {
    return list;
  }
  return [
    {
      sentence: 'The scholars gathered before dawn to examine the newly uncovered inscriptions.',
      targetClause: 'to examine the newly uncovered inscriptions',
      explanation: 'Original demonstrative example showing this syntactic clause structure.',
      cadenceEffect: 'Presents clear illustrative syntax.'
    }
  ];
}
