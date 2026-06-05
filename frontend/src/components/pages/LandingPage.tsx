import { useNavigate } from 'react-router-dom';
import Header from '../common/Header';
import TapeButton from '../common/TapeButton';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleCreateVinyl = () => {
    navigate('/create/step1');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <Header />
      
      <div className="vinyl-container my-8">
        <img
          src="/images/vinyl/base-vinyl.png"
          alt="Vinyl Record"
          className="w-full h-full vinyl-spinning"
        />
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-sheppards mb-6 text-gray-700">
          Create your personalized vinyl playlist
        </h2>
        <TapeButton onClick={handleCreateVinyl}>
          Create a vinyl
        </TapeButton>
      </div>
    </div>
  );
};

export default LandingPage;

// Made with Bob
