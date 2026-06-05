import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VinylState } from '../../types/vinyl.types';
import Header from '../common/Header';
import VinylPreview from '../vinyl/VinylPreview';
import TapeButton from '../common/TapeButton';

const SharedVinyl = () => {
  const { shareCode } = useParams<{ shareCode: string }>();
  const navigate = useNavigate();
  const [vinylData, setVinylData] = useState<VinylState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (shareCode) {
      fetchVinylData(shareCode);
    }
  }, [shareCode]);

  const fetchVinylData = async (code: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/vinyls/${code}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Vinyl not found');
        }
        throw new Error('Failed to load vinyl');
      }

      const data = await response.json();
      setVinylData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vinyl');
      console.error('Error fetching vinyl:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateYourOwn = () => {
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col px-4 py-8">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vinyl-yellow mx-auto mb-4"></div>
            <p className="font-courier text-lg">Loading vinyl...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !vinylData) {
    return (
      <div className="min-h-screen flex flex-col px-4 py-8">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md">
            <h2 className="text-3xl font-jacquarda mb-4">Oops!</h2>
            <p className="font-courier text-lg mb-6">
              {error || 'This vinyl could not be found.'}
            </p>
            <TapeButton onClick={handleCreateYourOwn}>
              Create Your Own Vinyl
            </TapeButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <Header />

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl mx-auto w-full mt-8">
        {/* Vinyl Display */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative">
            <VinylPreview />
          </div>
        </div>

        {/* Vinyl Info */}
        <div className="w-full lg:w-1/2 max-w-md">
          <h2 className="text-4xl font-jacquarda mb-4 text-center lg:text-left">
            {vinylData.playlistName}
          </h2>
          <p className="text-xl font-sheppards mb-8 text-center lg:text-left text-gray-600">
            by {vinylData.userName}
          </p>

          {/* Vinyl Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="font-jacquarda text-xl mb-4">About This Vinyl</h3>
            <div className="space-y-2 font-courier text-sm">
              <div>
                <span className="text-gray-600">Created by:</span>{' '}
                <span className="font-semibold">{vinylData.userName}</span>
              </div>
              <div>
                <span className="text-gray-600">Playlist:</span>{' '}
                <span className="font-semibold">{vinylData.playlistName}</span>
              </div>
              <div>
                <span className="text-gray-600">Stickers:</span>{' '}
                <span className="font-semibold">{vinylData.stickers.length}</span>
              </div>
              {vinylData.coverImage.preview && (
                <div>
                  <span className="text-gray-600">Custom Cover:</span>{' '}
                  <span className="font-semibold">Yes</span>
                </div>
              )}
            </div>
          </div>

          {/* Track List Placeholder */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="font-jacquarda text-xl mb-4">Track List</h3>
            <p className="font-courier text-sm text-gray-500 italic">
              Track list will be available when Spotify integration is added in v2.0
            </p>
          </div>

          {/* CTA */}
          <div className="bg-vinyl-yellow bg-opacity-20 border-2 border-vinyl-yellow rounded-lg p-6">
            <h3 className="font-jacquarda text-xl mb-3">Like this vinyl?</h3>
            <p className="font-courier text-sm mb-4">
              Create your own personalized vinyl with custom playlists, cover art, and stickers!
            </p>
            <TapeButton onClick={handleCreateYourOwn} className="w-full">
              Create Your Own
            </TapeButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharedVinyl;

// Made with Bob
