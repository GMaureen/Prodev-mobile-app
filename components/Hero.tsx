
import React from 'react';
import StoreButtons from './StoreButtons';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Get Your Professional Developer <span className="text-primary">On The Go</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-text mb-8 max-w-xl mx-auto md:mx-0">
              The ultimate mobile app for developers to manage projects, collaborate with teams, and write code from anywhere. Boost your productivity today.
            </p>
            <StoreButtons />
          </div>
          <div className="flex justify-center">
            <img src="https://picsum.photos/id/1/400/800" alt="App Mockup" className="rounded-3xl shadow-2xl max-h-[70vh] object-cover border-4 border-secondary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
