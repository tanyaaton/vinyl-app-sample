import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVinyl } from '../../context/VinylContext';
import Header from '../common/Header';
import StepIndicator from '../common/StepIndicator';
import VinylPreview from '../vinyl/VinylPreview';
import TapeButton from '../common/TapeButton';

const StepFour = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useVinyl();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    // Generate vinyl on mount if not already generated
    if (!state.shareCode && !isGenerating) {
      generateVinyl();
    }
  }, []);

  const generateVinyl = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      // Prepare form data
      const formData = new FormData();
      formData.append('userName', state.userName);
      formData.append('playlistName', state.playlistName);
      formData.append('stickers', JSON.stringify(state.stickers));
      
      if (state.coverImage.file) {
        formData.append('coverImage', state.coverImage.file);
      }

      // Call API to generate vinyl
      const response = await fetch('/api/vinyls', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to generate vinyl');
      }

      const data = await response.json();

      // Update state with share code and generated image URL
      dispatch({
        type: 'SET_SHARE_CODE',
        payload: data.shareCode,
      });

      dispatch({
        type: 'SET_GENERATED_IMAGE_URL',
        payload: data.vinylUrl,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate vinyl');
      console.error('Error generating vinyl:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getShareableLink = () => {
    if (!state.shareCode) return '';
    return `${window.location.origin}/vinyl/${state.shareCode}`;
  };

  const handleCopyLink = async () => {
    const link = getShareableLink();
    try {
      await navigator.clipboard.writeText(link);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleCreateAnother = () => {
    dispatch({ type: 'RESET_STATE' });
    navigate('/');
  };

  const handleBack = () => {
    dispatch({ type: 'PREV_STEP' });
    navigate('/create/step3');
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <Header />
      <StepIndicator currentStep={4} />

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl mx-auto w-full">
        {/* Vinyl Display */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <VinylPreview />
        </div>

        {/* Share Section */}
        <div className="w-full lg:w-1/2 max-w-md">
          <h2 className="text-3xl font-jacquarda mb-8 text-center lg:text-left">
            Your vinyl is ready!
          </h2>

          {isGenerating && (
            <div className="bg-yellow-50 border-2 border-vinyl-yellow rounded-lg p-6 mb-6">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-vinyl-yellow"></div>
                <p className="font-courier text-sm">Generating your vinyl...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-6">
              <p className="font-courier text-sm text-red-700 mb-3">{error}</p>
              <TapeButton onClick={generateVinyl} className="w-full">
                Try Again
              </TapeButton>
            </div>
          )}

          {state.shareCode && !isGenerating && (
            <>
              {/* Vinyl Details */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="font-jacquarda text-xl mb-4">Vinyl Details</h3>
                <div className="space-y-2 font-courier text-sm">
                  <div>
                    <span className="text-gray-600">Created by:</span>{' '}
                    <span className="font-semibold">{state.userName}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Playlist:</span>{' '}
                    <span className="font-semibold">{state.playlistName}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Stickers:</span>{' '}
                    <span className="font-semibold">{state.stickers.length}</span>
                  </div>
                </div>
              </div>

              {/* Share Link */}
              <div className="bg-vinyl-yellow bg-opacity-20 border-2 border-vinyl-yellow rounded-lg p-6 mb-6">
                <h3 className="font-jacquarda text-xl mb-4">Share Your Vinyl</h3>
                <div className="space-y-3">
                  <div className="bg-white rounded p-3 font-courier text-sm break-all">
                    {getShareableLink()}
                  </div>
                  <TapeButton onClick={handleCopyLink} className="w-full">
                    {copySuccess ? '✓ Copied!' : 'Copy Link'}
                  </TapeButton>
                </div>
              </div>

              {/* Track List Placeholder */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="font-jacquarda text-xl mb-4">Track List</h3>
                <p className="font-courier text-sm text-gray-500 italic">
                  Track list will be available when Spotify integration is added in v2.0
                </p>
              </div>
            </>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <TapeButton onClick={handleBack} className="flex-1" disabled={isGenerating}>
              Back
            </TapeButton>
            <TapeButton onClick={handleCreateAnother} className="flex-1">
              Create Another
            </TapeButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepFour;

// Made with Bob
