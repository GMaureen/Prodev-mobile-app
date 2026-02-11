
import React from 'react';
import type { Feature, PricingPlan, Testimonial, FaqItem } from './types';

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className || "w-6 h-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const FEATURES: Feature[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    title: 'Code Quality',
    description: 'Write clean, efficient, and maintainable code with our advanced linting and formatting tools.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    title: 'Real-time Collaboration',
    description: 'Work together with your team in real-time, with shared cursors, code, and terminals.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
    title: 'Task Management',
    description: 'Keep your projects on track with our integrated task management and issue tracking system.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
    title: 'Secure Cloud Storage',
    description: 'All your projects are safely stored and backed up in our secure, encrypted cloud infrastructure.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    title: '24/7 Support',
    description: 'Get help whenever you need it with our dedicated support team, available around the clock.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    title: 'Project Analytics',
    description: 'Gain valuable insights into your development process with our powerful analytics dashboard.',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Basic',
    price: { monthly: 9, yearly: 90 },
    features: ['1 Project', '10 GB Storage', 'Basic Collaboration', 'Email Support'],
    isPopular: false,
  },
  {
    name: 'Pro',
    price: { monthly: 29, yearly: 290 },
    features: ['10 Projects', '100 GB Storage', 'Advanced Collaboration', 'Priority Support', 'Project Analytics'],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: 99, yearly: 990 },
    features: ['Unlimited Projects', '1 TB Storage', 'Real-time Collaboration', '24/7 Phone Support', 'Dedicated Account Manager'],
    isPopular: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Maureen.Dev has completely transformed our development workflow. The real-time collaboration is a game-changer for our remote team.',
    author: 'Sarah Johnson',
    title: 'Lead Developer, TechCorp',
    avatar: 'https://picsum.photos/id/1005/100/100',
  },
  {
    quote: 'I love the clean interface and powerful features. It helps me stay organized and write better code. Highly recommended!',
    author: 'Michael Chen',
    title: 'Freelance Developer',
    avatar: 'https://picsum.photos/id/1011/100/100',
  },
  {
    quote: 'The project analytics dashboard gives us incredible insights into our team\'s performance. We\'ve seen a 20% increase in productivity.',
    author: 'Emily Rodriguez',
    title: 'CTO, Innovate Solutions',
    avatar: 'https://picsum.photos/id/1027/100/100',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What is Maureen.Dev?',
        answer: 'Maureen.Dev is a comprehensive mobile application designed for developers to manage projects, collaborate in real-time, and improve code quality on the go.'
    },
    {
        question: 'Is there a free trial available?',
        answer: 'Yes, we offer a 14-day free trial for our Pro plan. No credit card is required to get started. You can explore all the features and see how Maureen.Dev fits your workflow.'
    },
    {
        question: 'Can I switch plans later?',
        answer: 'Absolutely! You can upgrade or downgrade your plan at any time from your account settings. The changes will be prorated and applied to your next billing cycle.'
    },
    {
        question: 'What platforms does Maureen.Dev support?',
        answer: 'Maureen.Dev is available on both iOS and Android devices. We also have a web version and desktop apps for macOS, Windows, and Linux for a seamless cross-platform experience.'
    },
    {
        question: 'How secure is my data?',
        answer: 'We take security very seriously. All your data is encrypted at rest and in transit using industry-standard protocols. Our infrastructure is hosted on secure cloud servers with regular backups.'
    }
];
