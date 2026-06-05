import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { VinylProvider } from './context/VinylContext';
import LandingPage from './components/pages/LandingPage';
import StepOne from './components/pages/StepOne';
import StepTwo from './components/pages/StepTwo';
import StepThree from './components/pages/StepThree';
import StepFour from './components/pages/StepFour';
import SharedVinyl from './components/pages/SharedVinyl';

function App() {
  return (
    <Router>
      <VinylProvider>
        <div className="min-h-screen bg-paper-beige">
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Creation Flow */}
            <Route path="/create/step1" element={<StepOne />} />
            <Route path="/create/step2" element={<StepTwo />} />
            <Route path="/create/step3" element={<StepThree />} />
            <Route path="/create/step4" element={<StepFour />} />
            
            {/* Shared Vinyl View */}
            <Route path="/vinyl/:shareCode" element={<SharedVinyl />} />
            
            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </VinylProvider>
    </Router>
  );
}

export default App;

// Made with Bob
