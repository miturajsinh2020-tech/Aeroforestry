import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  return (
    <div className="min-h-screen bg-white">
      <Header currentView={currentView} setView={setCurrentView} />
      
      {currentView === 'landing' && (
        <main>
          <Hero onCtaClick={() => setCurrentView('dashboard')} />
          <Services />
        </main>
      )}

      {currentView === 'dashboard' && (
        <main>
          <Dashboard />
        </main>
      )}

      <Footer />
    </div>
  );
};

export default App;