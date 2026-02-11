
import React from 'react';

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: string[];
  isPopular: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
