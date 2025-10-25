import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import ChatbotTeaser from './components/ChatbotTeaser';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Features />
      <DashboardPreview />
      <ChatbotTeaser />
    </>
  );
};

export default HomePage;
