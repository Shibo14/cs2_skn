import React from 'react';
import { useAppStore } from '@/lib/store';
import {
  Header,
  Navigation,
  MarketTab,
  TreeTab,
  ProfileTab,
  FavoritesTab,
  BuyModal,
  WithdrawModal,
  DailyBonusToast,
} from '@/components';

const App: React.FC = () => {
  const { activeTab } = useAppStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white">
      <Header />
      
      <DailyBonusToast />
      
      <main className="pb-24 px-4">
        {activeTab === 'market' && <MarketTab />}
        {activeTab === 'tree' && <TreeTab />}
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'favorites' && <FavoritesTab />}
      </main>
      
      <BuyModal />
      <WithdrawModal />
      <Navigation />
    </div>
  );
};

export default App;
