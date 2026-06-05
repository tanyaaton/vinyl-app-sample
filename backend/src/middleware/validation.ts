import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';

/**
 * Validation middleware to check for validation errors
 */
export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array(),
    });
  }
  
  next();
};

/**
 * Validation rules for creating a vinyl
 */
export const createVinylValidation = [
  body('userName')
    .trim()
    .notEmpty()
    .withMessage('User name is required')
    .isLength({ min: 1, max: 50 })
    .withMessage('User name must be between 1 and 50 characters'),
  
  body('playlistName')
    .trim()
    .notEmpty()
    .withMessage('Playlist name is required')
    .isLength({ min: 1, max: 50 })
    .withMessage('Playlist name must be between 1 and 50 characters'),
  
  body('stickers')
    .optional()
    .isJSON()
    .withMessage('Stickers must be a valid JSON array'),
];

/**
 * Validation rules for share code
 */
export const shareCodeValidation = [
  body('shareCode')
    .trim()
    .notEmpty()
    .withMessage('Share code is required')
    .isLength({ min: 8, max: 10 })
    .withMessage('Share code must be between 8 and 10 characters')
    .matches(/^[a-zA-Z0-9]+$/)
    .withMessage('Share code must contain only alphanumeric characters'),
];

// Made with Bob
