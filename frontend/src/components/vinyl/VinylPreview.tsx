import { useVinyl } from '../../context/VinylContext';

const VinylPreview = () => {
  const { state } = useVinyl();

  return (
    <div className="vinyl-container relative">
      <img
        src="/images/vinyl/base-vinyl.png"
        alt="Vinyl Record"
        className="w-full h-full"
      />
      
      {/* User name on vinyl */}
      {state.userName && (
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-center">
          <p className="font-jacquarda text-lg text-gray-800">
            {state.userName}
          </p>
        </div>
      )}
      
      {/* Playlist name on vinyl */}
      {state.playlistName && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="font-sheppards text-2xl text-gray-800">
            {state.playlistName}
          </p>
        </div>
      )}
      
      {/* Cover image preview */}
      {state.coverImage.preview && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={state.coverImage.preview}
            alt="Cover preview"
            className="w-[340px] h-[342px] object-cover opacity-35"
          />
        </div>
      )}
      
      {/* Stickers */}
      {state.stickers.map((sticker, index) => (
        <img
          key={index}
          src={`/images/stickers/${sticker.type}.png`}
          alt={sticker.type}
          className={`absolute w-16 h-16 ${getStickerPositionClass(sticker.position)}`}
        />
      ))}
    </div>
  );
};

const getStickerPositionClass = (position: string): string => {
  switch (position) {
    case 'top-left':
      return 'top-4 left-4';
    case 'top-right':
      return 'top-4 right-4';
    case 'bottom-left':
      return 'bottom-4 left-4';
    case 'bottom-right':
      return 'bottom-4 right-4';
    default:
      return '';
  }
};

export default VinylPreview;

// Made with Bob
