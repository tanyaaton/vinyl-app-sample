interface StepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

const StepIndicator = ({ currentStep, totalSteps = 4 }: StepIndicatorProps) => {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`step-indicator ${
              step < currentStep
                ? 'completed'
                : step === currentStep
                ? 'active'
                : 'inactive'
            }`}
          >
            {step}
          </div>
          {step < totalSteps && (
            <div className="w-12 h-0.5 bg-gray-300 mx-2" />
          )}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;

// Made with Bob
