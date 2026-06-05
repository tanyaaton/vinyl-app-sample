import { createContext, useContext, useReducer, ReactNode } from 'react';
import { VinylState, VinylAction, VinylContextType } from '../types/vinyl.types';

const initialState: VinylState = {
  step: 1,
  userName: '',
  playlistName: '',
  coverImage: {
    file: null,
    preview: null,
  },
  stickers: [],
  shareCode: undefined,
  generatedImageUrl: undefined,
};

const vinylReducer = (state: VinylState, action: VinylAction): VinylState => {
  switch (action.type) {
    case 'SET_USER_NAME':
      return { ...state, userName: action.payload };
    
    case 'SET_PLAYLIST_NAME':
      return { ...state, playlistName: action.payload };
    
    case 'SET_COVER_IMAGE':
      return { ...state, coverImage: action.payload };
    
    case 'ADD_STICKER':
      return { ...state, stickers: [...state.stickers, action.payload] };
    
    case 'REMOVE_STICKER':
      return {
        ...state,
        stickers: state.stickers.filter(s => s.position !== action.payload),
      };
    
    case 'NEXT_STEP':
      return { ...state, step: Math.min(state.step + 1, 5) as VinylState['step'] };
    
    case 'PREV_STEP':
      return { ...state, step: Math.max(state.step - 1, 1) as VinylState['step'] };
    
    case 'SET_SHARE_CODE':
      return { ...state, shareCode: action.payload };
    
    case 'SET_GENERATED_IMAGE_URL':
      return { ...state, generatedImageUrl: action.payload };
    
    case 'RESET_STATE':
      return initialState;
    
    default:
      return state;
  }
};

const VinylContext = createContext<VinylContextType | undefined>(undefined);

export const VinylProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(vinylReducer, initialState);

  return (
    <VinylContext.Provider value={{ state, dispatch }}>
      {children}
    </VinylContext.Provider>
  );
};

export const useVinyl = () => {
  const context = useContext(VinylContext);
  if (context === undefined) {
    throw new Error('useVinyl must be used within a VinylProvider');
  }
  return context;
};

// Made with Bob
