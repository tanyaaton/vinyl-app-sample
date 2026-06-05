import { VinylModel, CreateVinylData, Vinyl } from '../models/Vinyl';
import { generateShareCode } from '../utils/shareCodeGenerator';
import { generateVinylImage, StickerData } from '../utils/imageCompositor';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/storage';

export interface CreateVinylInput {
  userName: string;
  playlistName: string;
  coverImageBuffer: Buffer;
  stickers: StickerData[];
}

export interface VinylServiceResponse {
  vinyl: Vinyl;
  shareableLink: string;
}

/**
 * Generate a unique share code
 */
const generateUniqueShareCode = async (): Promise<string> => {
  let shareCode: string;
  let attempts = 0;
  const maxAttempts = 10;

  do {
    shareCode = generateShareCode();
    const exists = await VinylModel.shareCodeExists(shareCode);
    
    if (!exists) {
      return shareCode;
    }
    
    attempts++;
  } while (attempts < maxAttempts);

  throw new Error('Failed to generate unique share code after multiple attempts');
};

/**
 * Create a new vinyl with image generation
 */
export const createVinyl = async (input: CreateVinylInput): Promise<VinylServiceResponse> => {
  try {
    // 1. Generate unique share code
    const shareCode = await generateUniqueShareCode();

    // 2. Upload cover image to Cloudinary
    const coverImageResult = await uploadToCloudinary(
      input.coverImageBuffer,
      `${shareCode}-cover.png`,
      'covers'
    );

    // 3. Generate vinyl composite image
    const vinylImageBuffer = await generateVinylImage({
      userName: input.userName,
      playlistName: input.playlistName,
      coverImageBuffer: input.coverImageBuffer,
      stickers: input.stickers,
    });

    // 4. Upload generated vinyl image to Cloudinary
    const vinylImageResult = await uploadToCloudinary(
      vinylImageBuffer,
      `${shareCode}-vinyl.png`,
      'vinyls'
    );

    // 5. Save vinyl record to database
    const vinylData: CreateVinylData = {
      share_code: shareCode,
      user_name: input.userName,
      playlist_name: input.playlistName,
      cover_image_url: coverImageResult.url,
      stickers: input.stickers,
      generated_image_url: vinylImageResult.url,
    };

    const vinyl = await VinylModel.create(vinylData);

    // 6. Generate shareable link
    const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const shareableLink = `${baseUrl}/vinyl/${shareCode}`;

    return {
      vinyl,
      shareableLink,
    };
  } catch (error) {
    console.error('Error creating vinyl:', error);
    throw new Error('Failed to create vinyl');
  }
};

/**
 * Get vinyl by share code
 */
export const getVinylByShareCode = async (shareCode: string): Promise<Vinyl | null> => {
  try {
    return await VinylModel.findByShareCode(shareCode);
  } catch (error) {
    console.error('Error fetching vinyl:', error);
    throw new Error('Failed to fetch vinyl');
  }
};

/**
 * Get vinyl by ID
 */
export const getVinylById = async (id: string): Promise<Vinyl | null> => {
  try {
    return await VinylModel.findById(id);
  } catch (error) {
    console.error('Error fetching vinyl:', error);
    throw new Error('Failed to fetch vinyl');
  }
};

/**
 * Delete vinyl and associated images
 */
export const deleteVinyl = async (id: string): Promise<boolean> => {
  try {
    // 1. Get vinyl record
    const vinyl = await VinylModel.findById(id);
    
    if (!vinyl) {
      return false;
    }

    // 2. Delete images from Cloudinary
    // Extract public_id from Cloudinary URL
    // URL format: https://res.cloudinary.com/cloud_name/image/upload/v123456/vinyl-app/covers/filename.png
    if (vinyl.cover_image_url) {
      const urlParts = vinyl.cover_image_url.split('/');
      const uploadIndex = urlParts.indexOf('upload');
      if (uploadIndex !== -1 && uploadIndex + 2 < urlParts.length) {
        // Get everything after 'upload/v123456/'
        const publicId = urlParts.slice(uploadIndex + 2).join('/').replace(/\.[^/.]+$/, '');
        await deleteFromCloudinary(publicId);
      }
    }

    if (vinyl.generated_image_url) {
      const urlParts = vinyl.generated_image_url.split('/');
      const uploadIndex = urlParts.indexOf('upload');
      if (uploadIndex !== -1 && uploadIndex + 2 < urlParts.length) {
        const publicId = urlParts.slice(uploadIndex + 2).join('/').replace(/\.[^/.]+$/, '');
        await deleteFromCloudinary(publicId);
      }
    }

    // 3. Delete database record
    return await VinylModel.delete(id);
  } catch (error) {
    console.error('Error deleting vinyl:', error);
    throw new Error('Failed to delete vinyl');
  }
};

/**
 * Get recent vinyls (for future features)
 */
export const getRecentVinyls = async (limit: number = 10): Promise<Vinyl[]> => {
  try {
    return await VinylModel.getRecent(limit);
  } catch (error) {
    console.error('Error fetching recent vinyls:', error);
    throw new Error('Failed to fetch recent vinyls');
  }
};

// Made with Bob
