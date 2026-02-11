
import React, { useState } from 'react';
import { PRICING_PLANS } from '../constants';
import { CheckIcon } from '../constants';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const targetElement = document.getElementById('cta');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Choose Your Plan</h2>
          <p className="text-lg text-gray-text mt-4 max-w-2xl mx-auto">
            Simple, transparent pricing. Choose the plan that's right for you.
          </p>
        </div>

        <div className="flex justify-center items-center space-x-4 mb-12">
          <span className={`font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" value="" className="sr-only peer" onChange={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')} />
            <div className="w-14 h-7 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
          </label>
          <span className={`font-medium ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
            Yearly <span className="text-primary text-sm">(Save 2 months)</span>
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`bg-secondary p-8 rounded-xl shadow-lg border-2 transition-all duration-300 ${plan.isPopular ? 'border-primary' : 'border-transparent'}`}
            >
              {plan.isPopular && (
                <div className="text-center mb-4">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-white text-center mb-2">{plan.name}</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-extrabold text-white">
                  ${billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly}
                </span>
                <span className="text-gray-text">
                  /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <CheckIcon className="w-5 h-5 text-primary mr-3" />
                    <span className="text-gray-text">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={handleGetStartedClick}
                className={`w-full font-semibold py-3 rounded-lg transition-colors ${
                  plan.isPopular
                    ? 'bg-primary text-white hover:bg-primary-hover'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
