import React from 'react';
import { Zap } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export const Header: React.FC = () => {
  const { userData, claimDailyBonus } = useAppStore();
  const isDailyClaimed = userData.daily_claimed === new Date().toDateString();

  return (
    <header className="glass sticky top-0 z-50 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
          <Zap className="w-6 h-6" />
        </div>
        <span className="font-display font-bold text-xl tracking-wider">SkinBozor</span>
      </div>
      <div className="flex items-center gap-3">
        <button 
          onClick={claimDailyBonus}
          disabled={isDailyClaimed}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
            isDailyClaimed
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30'
          }`}
        >
          {isDailyClaimed ? '✓ Olingan' : '🎁 Kunlik'}
        </button>
        <div className="glass px-4 py-2 rounded-xl flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600" />
          <span className="font-bold text-yellow-400">{userData.sbx_balance} SBX</span>
        </div>
      </div>
    </header>
  );
};
