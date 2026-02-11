
import React from 'react';

const AppStoreIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2 shrink-0" fill="currentColor" viewBox="0 0 32 32">
      <path d="M28.48,17.26a1,1,0,0,0-.73.15,6.18,6.18,0,0,1-7.1,0,1,1,0,0,0-.73-0.15,1,1,0,0,0-.73.15,6.18,6.18,0,0,1-7.1,0,1,1,0,0,0-.73-0.15A1,1,0,0,0,10.63,17.4a6.18,6.18,0,0,1-7.1,0,1,1,0,0,0-1.46.15,9.65,9.65,0,0,0-2,6.84,10.3,10.3,0,0,0,2,6.83,1,1,0,0,0,.73.41,1,1,0,0,0,.73-0.14,6.18,6.18,0,0,1,7.1,0,1,1,0,0,0,.73.14,1,1,0,0,0,.73-0.14,6.18,6.18,0,0,1,7.1,0,1,1,0,0,0,.73.14,1,1,0,0,0,.73-0.14,6.18,6.18,0,0,1,7.1,0,1,1,0,0,0,.73.14,1,1,0,0,0,.73-0.14,10.2,10.2,0,0,0,2-6.83,9.65,9.65,0,0,0-2-6.84A1,1,0,0,0,28.48,17.26ZM25.86,4.14a1,1,0,0,0-1.41,0L17,11.59V1a1,1,0,0,0-2,0V11.59L7.55,4.14a1,1,0,0,0-1.41,0,1,1,0,0,0,0,1.41L13.59,13,6.14,20.45a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0L15,14.41V23a1,1,0,0,0,2,0V14.41l7.45,7.45a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41L18.41,13l7.45-7.45A1,1,0,0,0,25.86,4.14Z"/>
    </svg>
);

const GooglePlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2 shrink-0" fill="currentColor" viewBox="0 0 32 32">
        <path d="M24.7,14.65,9.35,3.32a2,2,0,0,0-3.05,1.8V26.88a2,2,0,0,0,3.05,1.8L24.7,17.35a2,2,0,0,0,0-2.7ZM8.3,25.4V6.6L20.4,16Z"/>
    </svg>
);

interface StoreButtonsProps {
  justify?: 'start' | 'center';
}

const StoreButtons: React.FC<StoreButtonsProps> = ({ justify = 'start' }) => {
  const justification = justify === 'center' ? 'sm:justify-center' : 'sm:justify-start';
  return (
    <div className={`flex flex-col sm:flex-row gap-4 justify-center ${justification}`}>
       <a
        href="https://www.apple.com/app-store/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-secondary text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-700 transition-transform transform hover:scale-105 shadow-lg"
      >
        <AppStoreIcon />
        <span>App Store</span>
      </a>
      <a
        href="https://play.google.com/store/apps"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-secondary text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-700 transition-transform transform hover:scale-105 shadow-lg"
      >
        <GooglePlayIcon />
        <span>Google Play</span>
      </a>
    </div>
  );
};

export default StoreButtons;
