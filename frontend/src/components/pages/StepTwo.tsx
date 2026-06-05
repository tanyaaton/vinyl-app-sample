import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVinyl } from '../../context/VinylContext';
import { validateImageFile } from '../../utils/validation';
import { createImagePreview, applyTransparency } from '../../utils/imageProcessing';
import Header from '../common/Header';
import StepIndicator from '../common/StepIndicator';
import VinylPreview from '../vinyl/VinylPreview';
import TapeButton from '../common/TapeButton';

const StepTwo = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useVinyl();
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    
    try {
      // Create preview with transparency
      const preview = await applyTransparency(file);
      
      dispatch({
        type: 'SET_COVER_IMAGE',
        payload: { file, preview },
      });
    } catch (err) {
      setError('Failed to process image. Please try again.');
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    dispatch({
      type: 'SET_COVER_IMAGE',
      payload: { file: null, preview: null },
    });
    setError('');
  };

  const handleNext = () => {
    if (!state.coverImage.file) {
      setError('Please upload a cover image');
      return;
    }

    dispatch({ type: 'NEXT_STEP' });
    navigate('/create/step3');
  };

  const handleBack = () => {
    dispatch({ type: 'PREV_STEP' });
    navigate('/create/step1');
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <Header />
      <StepIndicator currentStep={2} />

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl mx-auto w-full">
        {/* Vinyl Preview */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <VinylPreview />
        </div>

        {/* Upload Section */}
        <div className="w-full lg:w-1/2 max-w-md">
          <h2 className="text-3xl font-jacquarda mb-8 text-center lg:text-left">
            Add your cover art
          </h2>

          {!state.coverImage.preview ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-4 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging
                  ? 'border-vinyl-yellow bg-yellow-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="space-y-4">
                <svg
                  className="mx-auto h-16 w-16 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="font-courier text-gray-600">
                  <p className="mb-2">Drag and drop your image here</p>
                  <p className="text-sm text-gray-500">or</p>
                </div>
                <TapeButton onClick={handleBrowseClick}>
                  Browse Files
                </TapeButton>
                <p className="text-xs text-gray-500 font-courier">
                  Supported: JPEG, PNG, WebP (Max 5MB)
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="border-2 border-gray-300 rounded-lg p-4">
                <img
                  src={state.coverImage.preview}
                  alt="Cover preview"
                  className="w-full h-64 object-cover rounded"
                />
              </div>
              <TapeButton onClick={handleRemoveImage} className="w-full">
                Replace Image
              </TapeButton>
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm mt-4 font-courier text-center">
              {error}
            </p>
          )}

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

export default StepTwo;

// Made with Bob
