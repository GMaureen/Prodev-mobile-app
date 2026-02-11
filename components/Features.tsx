
import React from 'react';
import { FEATURES } from '../constants';
import type { Feature } from '../types';

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <div className="bg-secondary p-8 rounded-xl shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-2">
    <div className="mb-4">{feature.icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
    <p className="text-gray-text">{feature.description}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Awesome Features</h2>
          <p className="text-lg text-gray-text mt-4 max-w-2xl mx-auto">
            Discover the powerful features that make Maureen.Dev the best choice for developers.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
