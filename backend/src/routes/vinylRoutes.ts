import express from 'express';
import multer from 'multer';
import * as vinylController from '../controllers/vinylController';

const router = express.Router();

// Configure multer for file uploads (memory storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880'), // 5MB default
  },
  fileFilter: (_req, file, cb) => {
    // Accept only image files
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
    
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.'));
    }
  },
});

/**
 * POST /api/vinyls
 * Create a new vinyl with cover image
 */
router.post('/', upload.single('coverImage'), vinylController.createVinyl);

/**
 * GET /api/vinyls/recent
 * Get recent vinyls (must be before /:shareCode to avoid conflict)
 */
router.get('/recent', vinylController.getRecentVinyls);

/**
 * GET /api/vinyls/:shareCode
 * Get vinyl by share code
 */
router.get('/:shareCode', vinylController.getVinylByShareCode);

/**
 * GET /api/vinyls/id/:id
 * Get vinyl by ID
 */
router.get('/id/:id', vinylController.getVinylById);

/**
 * DELETE /api/vinyls/:id
 * Delete vinyl (future: add authentication)
 */
router.delete('/:id', vinylController.deleteVinyl);

export default router;

// Made with Bob
