import { useNavigate } from 'react-router-dom';
import { useVinyl } from '../../context/VinylContext';
import { StickerType, StickerPosition } from '../../types/vinyl.types';
import Header from '../common/Header';
import StepIndicator from '../common/StepIndicator';
import VinylPreview from '../vinyl/VinylPreview';
import TapeButton from '../common/TapeButton';

const STICKER_TYPES: StickerType[] = ['stars', 'stamp', 'psiloveu', 'ribbon'];

const StepThree = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useVinyl();

  const getNextAvailablePosition = (): StickerPosition | null => {
    const positions: StickerPosition[] = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
    const usedPositions = state.stickers.map(s => s.position);
    return positions.find(p => !usedPositions.includes(p)) || null;
  };

  const handleAddSticker = (type: StickerType) => {
    const position = getNextAvailablePosition();
    if (!position) {
      return; // All corners are filled
    }

    dispatch({
      type: 'ADD_STICKER',
      payload: { type, position },
    });
  };

  const handleRemoveSticker = (position: StickerPosition) => {
    dispatch({
      type: 'REMOVE_STICKER',
      payload: position,
    });
  };

  const isStickerPlaced = (type: StickerType): boolean => {
    return state.stickers.some(s => s.type === type);
  };

  const getStickerAtPosition = (position: StickerPosition) => {
    return state.stickers.find(s => s.position === position);
  };

  const handleNext = () => {
    dispatch({ type: 'NEXT_STEP' });
    navigate('/create/step4');
  };

  const handleBack = () => {
    dispatch({ type: 'PREV_STEP' });
    navigate('/create/step2');
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <Header />
      <StepIndicator currentStep={3} />

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl mx-auto w-full">
        {/* Vinyl Preview */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <VinylPreview />
        </div>

        {/* Sticker Selection */}
        <div className="w-full lg:w-1/2 max-w-md">
          <h2 className="text-3xl font-jacquarda mb-8 text-center lg:text-left">
            Decorate your vinyl
          </h2>

          <div className="space-y-6">
            {/* Sticker Palette */}
            <div>
              <p className="text-sm font-courier mb-4 text-gray-600">
                Click a sticker to add it to your vinyl (max 4)
              </p>
              <div className="grid grid-cols-2 gap-4">
                {STICKER_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleAddSticker(type)}
                    disabled={state.stickers.length >= 4 || isStickerPlaced(type)}
                    className={`relative p-6 border-2 rounded-lg transition-all ${
                      isStickerPlaced(type)
                        ? 'border-vinyl-yellow bg-yellow-50 opacity-50 cursor-not-allowed'
                        : 'border-gray-300 hover:border-vinyl-yellow hover:bg-yellow-50 cursor-pointer'
                    } ${state.stickers.length >= 4 && !isStickerPlaced(type) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <img
                      src={`/images/stickers/${type}.png`}
                      alt={type}
                      className="w-full h-20 object-contain"
                    />
                    <p className="text-xs font-courier text-center mt-2 capitalize">
                      {type}
                    </p>
                    {isStickerPlaced(type) && (
                      <div className="absolute top-2 right-2 bg-vinyl-yellow rounded-full w-6 h-6 flex items-center justify-center">
                        <span className="text-xs">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Placed Stickers Info */}
            {state.stickers.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-courier mb-2 font-semibold">
                  Placed Stickers ({state.stickers.length}/4):
                </p>
                <div className="space-y-2">
                  {state.stickers.map((sticker) => (
                    <div
                      key={sticker.position}
                      className="flex items-center justify-between bg-white p-2 rounded"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={`/images/stickers/${sticker.type}.png`}
                          alt={sticker.type}
                          className="w-8 h-8 object-contain"
                        />
                        <span className="text-sm font-courier capitalize">
                          {sticker.type} - {sticker.position.replace('-', ' ')}
                        </span>
                      </div>
                      <button
                        onClick={() => handleRemoveSticker(sticker.position)}
                        className="text-red-500 hover:text-red-700 text-sm font-courier"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {state.stickers.length === 0 && (
              <p className="text-sm font-courier text-gray-500 text-center italic">
                No stickers added yet. Click a sticker above to add it!
              </p>
            )}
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

export default StepThree;

// Made with Bob
