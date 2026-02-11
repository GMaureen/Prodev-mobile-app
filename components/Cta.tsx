
import React from 'react';
import StoreButtons from './StoreButtons';

const Cta: React.FC = () => {
  return (
    <section id="cta" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary p-12 rounded-2xl text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            Download Maureen.Dev today and take your development workflow to the next level, wherever you are.
          </p>
          <div className="flex justify-center">
            <StoreButtons justify="center" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
