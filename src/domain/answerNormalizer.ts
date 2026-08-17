/**
 * Normalizes a Turkish string for answer comparison.
 * - Applies Unicode NFC normalization.
 * - Trims leading/trailing whitespace.
 * - Converts to Turkish lowercase (tr-TR).
 * - Collapses multiple spaces into a single space.
 * - Removes common punctuation and symbols (e.g. hyphens, apostrophes, periods).
 * - Maps Turkish circumflex accented vowels (â -> a, î -> i, û -> u) for fuzzy matching.
 */
export function normalizeAnswer(text: string): string {
  if (!text) return '';
  
  return text
    .normalize('NFC')
    .trim()
    .toLocaleLowerCase('tr-TR')
    // Replace multiple whitespaces with a single space
    .replace(/\s+/g, ' ')
    // Remove punctuation, keeping alphanumeric characters and spaces
    .replace(/[.,'’"?!()-]/g, '')
    // Map circumflex characters to normal vowels
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .trim();
}

/**
 * Checks if the user answer matches any of the accepted answers.
 */
export function isCorrectAnswer(userAnswer: string, acceptedAnswers: string[]): boolean {
  const normalizedUser = normalizeAnswer(userAnswer);
  return acceptedAnswers.some(accepted => normalizeAnswer(accepted) === normalizedUser);
}
