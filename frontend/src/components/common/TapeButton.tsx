import { ReactNode } from 'react';

interface TapeButtonProps {
  onClick: () => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

const TapeButton = ({ onClick, children, disabled = false, className = '' }: TapeButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`tape-button ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      {children}
    </button>
  );
};

export default TapeButton;

// Made with Bob
