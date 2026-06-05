import { customAlphabet } from 'nanoid';

// Define a custom alphabet for URL-safe share codes
// Excludes similar-looking characters: 0, O, I, l
const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

// Create a nanoid generator with custom alphabet
const nanoid = customAlphabet(alphabet, 8);

/**
 * Generate a unique share code for a vinyl
 * @returns A random 8-character URL-safe string
 * @example "a7Bx9Km2"
 */
export const generateShareCode = (): string => {
  return nanoid();
};

/**
 * Validate a share code format
 * @param code - The share code to validate
 * @returns True if the code matches the expected format
 */
export const isValidShareCode = (code: string): boolean => {
  // Check if code is exactly 8 characters and contains only allowed characters
  const regex = new RegExp(`^[${alphabet}]{8}$`);
  return regex.test(code);
};

/**
 * Generate multiple unique share codes
 * @param count - Number of codes to generate
 * @returns Array of unique share codes
 */
export const generateMultipleShareCodes = (count: number): string[] => {
  const codes = new Set<string>();
  
  while (codes.size < count) {
    codes.add(generateShareCode());
  }
  
  return Array.from(codes);
};

// Made with Bob
