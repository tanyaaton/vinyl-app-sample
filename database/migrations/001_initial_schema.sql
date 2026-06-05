-- Vinyl Playlist Application - Initial Database Schema
-- Version: 1.0.0
-- Description: Creates the vinyls table with support for user names, playlists, cover images, and stickers

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Vinyls table
CREATE TABLE IF NOT EXISTS vinyls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  share_code VARCHAR(10) UNIQUE NOT NULL,
  user_name VARCHAR(100) NOT NULL,
  playlist_name VARCHAR(100) NOT NULL,
  cover_image_url TEXT,
  stickers JSONB DEFAULT '[]'::jsonb,
  generated_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for fast lookups by share code
CREATE INDEX IF NOT EXISTS idx_share_code ON vinyls(share_code);

-- Index for created_at for sorting
CREATE INDEX IF NOT EXISTS idx_created_at ON vinyls(created_at DESC);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to call the function before update
CREATE TRIGGER update_vinyls_updated_at
  BEFORE UPDATE ON vinyls
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Comments for documentation
COMMENT ON TABLE vinyls IS 'Stores vinyl record data including user information, playlist details, and generated images';
COMMENT ON COLUMN vinyls.id IS 'Unique identifier for the vinyl record';
COMMENT ON COLUMN vinyls.share_code IS 'Short unique code for sharing (e.g., "a7Bx9Km2")';
COMMENT ON COLUMN vinyls.user_name IS 'Name of the user who created the vinyl';
COMMENT ON COLUMN vinyls.playlist_name IS 'Name of the playlist on the vinyl';
COMMENT ON COLUMN vinyls.cover_image_url IS 'URL to the uploaded cover image';
COMMENT ON COLUMN vinyls.stickers IS 'JSON array of sticker objects with type and position';
COMMENT ON COLUMN vinyls.generated_image_url IS 'URL to the final generated vinyl image';
COMMENT ON COLUMN vinyls.created_at IS 'Timestamp when the vinyl was created';
COMMENT ON COLUMN vinyls.updated_at IS 'Timestamp when the vinyl was last updated';

-- Future: Users table for Spotify integration (v2.0)
-- Uncomment when implementing authentication
/*
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  spotify_id VARCHAR(100) UNIQUE,
  email VARCHAR(255),
  display_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add user_id column to vinyls table
ALTER TABLE vinyls ADD COLUMN user_id UUID REFERENCES users(id) ON DELETE SET NULL;

-- Index for user_id
CREATE INDEX IF NOT EXISTS idx_user_id ON vinyls(user_id);

-- Trigger for users table
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
*/

-- Made with Bob
