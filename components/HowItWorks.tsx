
import React from 'react';

const steps = [
  {
    step: 1,
    title: 'Download the App',
    description: 'Get started by downloading the Maureen.Dev app from the App Store or Google Play. Installation is quick and easy.',
    image: 'https://picsum.photos/id/12/500/500',
  },
  {
    step: 2,
    title: 'Create Your Profile',
    description: 'Sign up and create your developer profile. Connect your GitHub or other accounts to import your projects seamlessly.',
    image: 'https://picsum.photos/id/15/500/500',
  },
  {
    step: 3,
    title: 'Start Your Project',
    description: 'You\'re all set! Start a new project or collaborate on an existing one. Enjoy the power of Maureen.Dev in your pocket.',
    image: 'https://picsum.photos/id/24/500/500',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">How It Works</h2>
          <p className="text-lg text-gray-text mt-4 max-w-2xl mx-auto">
            Getting started with Maureen.Dev is as easy as one, two, three.
          </p>
        </div>
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={step.step} className="grid md:grid-cols-2 gap-12 items-center">
              <div className={`text-center md:text-left ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                <span className="inline-block bg-primary text-white text-sm font-bold px-3 py-1 rounded-full mb-4">
                  Step {step.step}
                </span>
                <h3 className="text-3xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-gray-text text-lg">{step.description}</p>
              </div>
              <div className={`flex justify-center ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                <img src={step.image} alt={step.title} className="rounded-xl shadow-2xl w-full max-w-md object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
