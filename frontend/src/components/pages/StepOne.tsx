import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVinyl } from '../../context/VinylContext';
import { validateUserName, validatePlaylistName } from '../../utils/validation';
import Header from '../common/Header';
import StepIndicator from '../common/StepIndicator';
import VinylPreview from '../vinyl/VinylPreview';
import TapeButton from '../common/TapeButton';

const StepOne = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useVinyl();
  const [errors, setErrors] = useState({ userName: '', playlistName: '' });

  const handleUserNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    dispatch({ type: 'SET_USER_NAME', payload: value });
    
    const error = validateUserName(value);
    setErrors(prev => ({ ...prev, userName: error }));
  };

  const handlePlaylistNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    dispatch({ type: 'SET_PLAYLIST_NAME', payload: value });
    
    const error = validatePlaylistName(value);
    setErrors(prev => ({ ...prev, playlistName: error }));
  };

  const handleNext = () => {
    const userNameError = validateUserName(state.userName);
    const playlistNameError = validatePlaylistName(state.playlistName);

    if (userNameError || playlistNameError) {
      setErrors({
        userName: userNameError,
        playlistName: playlistNameError,
      });
      return;
    }

    dispatch({ type: 'NEXT_STEP' });
    navigate('/create/step2');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <Header />
      <StepIndicator currentStep={1} />

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl mx-auto w-full">
        {/* Vinyl Preview */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <VinylPreview />
        </div>

        {/* Input Form */}
        <div className="w-full lg:w-1/2 max-w-md">
          <h2 className="text-3xl font-jacquarda mb-8 text-center lg:text-left">
            Let's create your vinyl
          </h2>

          <div className="space-y-6">
            <div>
              <label htmlFor="userName" className="block text-sm font-courier mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="userName"
                value={state.userName}
                onChange={handleUserNameChange}
                maxLength={50}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-courier focus:outline-none focus:border-vinyl-yellow"
                placeholder="Enter your name"
              />
              {errors.userName && (
                <p className="text-red-500 text-sm mt-1 font-courier">{errors.userName}</p>
              )}
            </div>

            <div>
              <label htmlFor="playlistName" className="block text-sm font-courier mb-2">
                Playlist Name
              </label>
              <input
                type="text"
                id="playlistName"
                value={state.playlistName}
                onChange={handlePlaylistNameChange}
                maxLength={50}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-courier focus:outline-none focus:border-vinyl-yellow"
                placeholder="Enter playlist name"
              />
              {errors.playlistName && (
                <p className="text-red-500 text-sm mt-1 font-courier">{errors.playlistName}</p>
              )}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <TapeButton onClick={handleBack} className="flex-1">
              Back
            </TapeButton>
            <TapeButton onClick={handleNext} className="flex-1">
              Next
            </TapeButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepOne;

// Made with Bob
