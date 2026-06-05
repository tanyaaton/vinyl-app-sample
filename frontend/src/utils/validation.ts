export const validateUserName = (name: string): string | null => {
  if (!name.trim()) {
    return 'User name is required';
  }
  if (name.length > 50) {
    return 'User name must be 50 characters or less';
  }
  return null;
};

export const validatePlaylistName = (name: string): string | null => {
  if (!name.trim()) {
    return 'Playlist name is required';
  }
  if (name.length > 50) {
    return 'Playlist name must be 50 characters or less';
  }
  return null;
};

export const validateImageFile = (file: File): string | null => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!validTypes.includes(file.type)) {
    return 'Please upload a JPEG, PNG, or WebP image';
  }

  if (file.size > maxSize) {
    return 'Image size must be less than 5MB';
  }

  return null;
};

// Made with Bob
