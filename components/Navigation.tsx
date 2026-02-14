
import React from 'react';
import { Home, Camera, MessageSquare, BarChart3 } from 'lucide-react';
import { Tab } from '../types';

interface NavigationProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: Tab.HOME, icon: Home, label: 'Home' },
    { id: Tab.SCAN, icon: Camera, label: 'Scan' },
    { id: Tab.CHAT, icon: MessageSquare, label: 'Pulse' },
    { id: Tab.STATS, icon: BarChart3, label: 'Stats' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 safe-bottom z-50">
      <div className="flex justify-around items-center py-3">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === id ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            <Icon size={24} strokeWidth={activeTab === id ? 2.5 : 2} />
            <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
