import { Request, Response, NextFunction } from 'express';
import * as vinylService from '../services/vinylService';
import { StickerData } from '../utils/imageCompositor';

/**
 * Create a new vinyl
 * POST /api/vinyls
 */
export const createVinyl = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userName, playlistName, stickers } = req.body;

    // Validate required fields
    if (!userName || !playlistName) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'userName and playlistName are required',
      });
    }

    // Validate cover image
    if (!req.file) {
      return res.status(400).json({
        error: 'Missing cover image',
        message: 'Cover image is required',
      });
    }

    // Parse stickers (should be JSON string from multipart form)
    let parsedStickers: StickerData[] = [];
    if (stickers) {
      try {
        parsedStickers = JSON.parse(stickers);
      } catch (error) {
        return res.status(400).json({
          error: 'Invalid stickers format',
          message: 'Stickers must be a valid JSON array',
        });
      }
    }

    // Create vinyl
    const result = await vinylService.createVinyl({
      userName,
      playlistName,
      coverImageBuffer: req.file.buffer,
      stickers: parsedStickers,
    });

    res.status(201).json({
      success: true,
      data: {
        vinyl: result.vinyl,
        shareableLink: result.shareableLink,
        shareCode: result.vinyl.share_code,
      },
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Get vinyl by share code
 * GET /api/vinyls/:shareCode
 */
export const getVinylByShareCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { shareCode } = req.params;

    if (!shareCode) {
      return res.status(400).json({
        error: 'Missing share code',
        message: 'Share code is required',
      });
    }

    const vinyl = await vinylService.getVinylByShareCode(shareCode);

    if (!vinyl) {
      return res.status(404).json({
        error: 'Vinyl not found',
        message: 'No vinyl found with the provided share code',
      });
    }

    res.status(200).json({
      success: true,
      data: vinyl,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Get vinyl by ID
 * GET /api/vinyls/id/:id
 */
export const getVinylById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'Missing vinyl ID',
        message: 'Vinyl ID is required',
      });
    }

    const vinyl = await vinylService.getVinylById(id);

    if (!vinyl) {
      return res.status(404).json({
        error: 'Vinyl not found',
        message: 'No vinyl found with the provided ID',
      });
    }

    res.status(200).json({
      success: true,
      data: vinyl,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Delete vinyl
 * DELETE /api/vinyls/:id
 */
export const deleteVinyl = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'Missing vinyl ID',
        message: 'Vinyl ID is required',
      });
    }

    const deleted = await vinylService.deleteVinyl(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'Vinyl not found',
        message: 'No vinyl found with the provided ID',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vinyl deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Get recent vinyls
 * GET /api/vinyls/recent
 */
export const getRecentVinyls = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;

    const vinyls = await vinylService.getRecentVinyls(limit);

    res.status(200).json({
      success: true,
      data: vinyls,
      count: vinyls.length,
    });
  } catch (error) {
    return next(error);
  }
};

// Made with Bob
