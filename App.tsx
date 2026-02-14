
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomeView from './components/HomeView';
import ScanView from './components/ScanView';
import ChatView from './components/ChatView';
import StatsView from './components/StatsView';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);

  const renderView = () => {
    switch (activeTab) {
      case Tab.HOME: return <HomeView />;
      case Tab.SCAN: return <ScanView />;
      case Tab.CHAT: return <ChatView />;
      case Tab.STATS: return <StatsView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
      <main className="flex-1 p-5 overflow-y-auto no-scrollbar">
        {renderView()}
      </main>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
