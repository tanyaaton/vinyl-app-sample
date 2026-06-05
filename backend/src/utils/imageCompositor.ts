import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';

export interface StickerData {
  type: 'stars' | 'stamp' | 'psiloveu' | 'ribbon';
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export interface VinylGenerationData {
  userName: string;
  playlistName: string;
  coverImageBuffer: Buffer;
  stickers: StickerData[];
}

// Sticker position coordinates (adjust based on actual vinyl dimensions)
const STICKER_POSITIONS = {
  'top-left': { x: 50, y: 50 },
  'top-right': { x: 650, y: 50 },
  'bottom-left': { x: 50, y: 650 },
  'bottom-right': { x: 650, y: 650 },
};

// Cover image position on vinyl (adjust based on Figma design)
const COVER_POSITION = {
  x: 378,
  y: 226,
  width: 340,
  height: 342,
};

/**
 * Get sticker position coordinates
 */
const getStickerPosition = (position: StickerData['position']) => {
  return STICKER_POSITIONS[position];
};

/**
 * Generate text overlay SVG for user name and playlist name
 */
const generateTextSvg = (userName: string, playlistName: string): string => {
  // SVG with text overlays (adjust positions and fonts based on design)
  return `
    <svg width="1000" height="1000">
      <style>
        .user-name { 
          font-family: 'Jacquarda Bastarda 9', serif; 
          font-size: 24px; 
          fill: #333; 
        }
        .playlist-name { 
          font-family: 'Mrs Sheppards', cursive; 
          font-size: 32px; 
          fill: #333; 
        }
      </style>
      <text x="500" y="150" text-anchor="middle" class="user-name">${userName}</text>
      <text x="500" y="200" text-anchor="middle" class="playlist-name">${playlistName}</text>
    </svg>
  `;
};

/**
 * Process cover image with 35% transparency overlay
 */
const processCoverImage = async (coverImageBuffer: Buffer): Promise<Buffer> => {
  try {
    // Resize and apply 35% opacity to cover image
    const resizedCover = await sharp(coverImageBuffer)
      .resize(COVER_POSITION.width, COVER_POSITION.height, {
        fit: 'cover',
        position: 'center',
      })
      .ensureAlpha()
      .composite([
        {
          input: Buffer.from([255, 255, 255, Math.round(255 * 0.65)]),
          raw: {
            width: 1,
            height: 1,
            channels: 4,
          },
          tile: true,
          blend: 'dest-in',
        },
      ])
      .toBuffer();

    // Load white cover base
    const coverBasePath = path.join(__dirname, '../../assets/vinyl/cover-base.png');
    const coverBase = await sharp(coverBasePath).toBuffer();

    // Composite cover image on white base
    const processedCover = await sharp(coverBase)
      .composite([
        {
          input: resizedCover,
          blend: 'over',
        },
      ])
      .png()
      .toBuffer();

    return processedCover;
  } catch (error) {
    console.error('Error processing cover image:', error);
    throw new Error('Failed to process cover image');
  }
};

/**
 * Load sticker image
 */
const loadSticker = async (stickerType: StickerData['type']): Promise<Buffer> => {
  try {
    const stickerPath = path.join(__dirname, `../../assets/stickers/${stickerType}.png`);
    return await fs.readFile(stickerPath);
  } catch (error) {
    console.error(`Error loading sticker ${stickerType}:`, error);
    throw new Error(`Failed to load sticker: ${stickerType}`);
  }
};

/**
 * Generate final vinyl image with all layers
 */
export const generateVinylImage = async (data: VinylGenerationData): Promise<Buffer> => {
  try {
    // 1. Load base vinyl image
    const baseVinylPath = path.join(__dirname, '../../assets/vinyl/base-vinyl.png');
    const baseVinyl = sharp(baseVinylPath);

    // 2. Process cover image with transparency
    const processedCover = await processCoverImage(data.coverImageBuffer);

    // 3. Prepare composite layers array
    const compositeLayers: sharp.OverlayOptions[] = [
      {
        input: processedCover,
        top: COVER_POSITION.y,
        left: COVER_POSITION.x,
      },
    ];

    // 4. Add stickers
    for (const sticker of data.stickers) {
      const stickerBuffer = await loadSticker(sticker.type);
      const position = getStickerPosition(sticker.position);
      
      compositeLayers.push({
        input: stickerBuffer,
        top: position.y,
        left: position.x,
      });
    }

    // 5. Add text overlays
    const textSvg = generateTextSvg(data.userName, data.playlistName);
    compositeLayers.push({
      input: Buffer.from(textSvg),
      top: 0,
      left: 0,
    });

    // 6. Composite all layers
    const finalImage = await baseVinyl
      .composite(compositeLayers)
      .png({ quality: 90 })
      .toBuffer();

    return finalImage;
  } catch (error) {
    console.error('Error generating vinyl image:', error);
    throw new Error('Failed to generate vinyl image');
  }
};

/**
 * Validate that all required assets exist
 */
export const validateAssets = async (): Promise<boolean> => {
  const assetsPath = path.join(__dirname, '../../assets');
  const missingAssets: string[] = [];
  
  // Check base vinyl
  try {
    await fs.access(path.join(assetsPath, 'vinyl/base-vinyl.png'));
  } catch {
    missingAssets.push('vinyl/base-vinyl.png');
  }
  
  try {
    await fs.access(path.join(assetsPath, 'vinyl/cover-base.png'));
  } catch {
    missingAssets.push('vinyl/cover-base.png');
  }
  
  // Check stickers
  const stickerTypes = ['stars', 'stamp', 'psiloveu', 'ribbon'];
  for (const type of stickerTypes) {
    try {
      await fs.access(path.join(assetsPath, `stickers/${type}.png`));
    } catch {
      missingAssets.push(`stickers/${type}.png`);
    }
  }
  
  if (missingAssets.length > 0) {
    console.log('⚠️  Missing asset files (vinyl generation will fail until added):');
    missingAssets.forEach(asset => console.log(`   - ${asset}`));
    console.log('   See backend/assets/*/README.md for instructions');
    return true; // Return true to allow server to start
  }
  
  console.log('✅ All required assets found');
  return true;
};

// Made with Bob
