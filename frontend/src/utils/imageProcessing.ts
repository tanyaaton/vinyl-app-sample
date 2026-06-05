export const applyTransparency = async (
  imageFile: File,
  coverBaseUrl: string = '/images/vinyl/cover-base.png'
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    const coverBase = new Image();
    const userImage = new Image();
    
    coverBase.onload = () => {
      canvas.width = 340;
      canvas.height = 342;
      
      // Draw white vinyl cover base
      ctx.drawImage(coverBase, 0, 0, 340, 342);
      
      userImage.onload = () => {
        // Draw user image at 35% opacity on top
        ctx.globalAlpha = 0.35;
        ctx.drawImage(userImage, 0, 0, 340, 342);
        
        // Reset alpha
        ctx.globalAlpha = 1.0;
        
        // Convert to data URL
        resolve(canvas.toDataURL('image/png'));
      };
      
      userImage.onerror = () => reject(new Error('Failed to load user image'));
      userImage.src = URL.createObjectURL(imageFile);
    };
    
    coverBase.onerror = () => reject(new Error('Failed to load cover base'));
    coverBase.src = coverBaseUrl;
  });
};

export const createImagePreview = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      if (e.target?.result) {
        resolve(e.target.result as string);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

// Made with Bob
