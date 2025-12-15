import React from 'react';
import { useAppStore } from '@/lib/store';
import { TabType } from '@/types';

const tabs: { id: TabType; icon: string; label: string }[] = [
  { id: 'market', icon: '🛒', label: 'Bozor' },
  { id: 'tree', icon: '🌳', label: 'Daraxt' },
  { id: 'favorites', icon: '❤️', label: 'Sevimlilar' },
  { id: 'profile', icon: '👤', label: 'Profil' },
];

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab } = useAppStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-purple-500/20 safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2 px-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center py-2 px-5 rounded-xl transition-all ${
              activeTab === tab.id 
                ? 'bg-purple-500/20 text-purple-300 scale-105' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-xl mb-0.5">{tab.icon}</span>
            <span className="text-xs font-semibold">{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="h-6 bg-transparent" />
    </nav>
  );
};
