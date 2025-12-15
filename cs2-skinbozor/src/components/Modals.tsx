import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { RARITY_COLORS } from '@/lib/constants';

export const BuyModal: React.FC = () => {
  const { selectedSkin, showBuyModal, setShowBuyModal } = useAppStore();
  
  if (!showBuyModal || !selectedSkin) return null;
  
  const rarityColor = RARITY_COLORS[selectedSkin.rarity] || RARITY_COLORS['Mil-Spec'];

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-end justify-center" 
      onClick={() => setShowBuyModal(false)}
    >
      <div 
        className="glass w-full max-w-lg rounded-t-3xl p-6 animate-slide-up" 
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-slate-600 rounded-full mx-auto mb-4" />
        
        <div className="flex gap-4 mb-4">
          <div className={`w-24 h-24 rounded-xl bg-gradient-to-br ${rarityColor} p-0.5 flex-shrink-0`}>
            <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden">
              <img src={selectedSkin.image} alt={selectedSkin.name} className="w-full h-full object-contain p-1" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg truncate">{selectedSkin.name}</h3>
            <p className="text-slate-400">{selectedSkin.condition}</p>
            <p className="text-2xl font-bold text-green-400 mt-2">${selectedSkin.price.toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-slate-800/50 rounded-xl p-3">
            <p className="text-xs text-slate-400">Float Value</p>
            <p className="font-bold">{selectedSkin.float}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3">
            <p className="text-xs text-slate-400">Paint Seed</p>
            <p className="font-bold">{selectedSkin.paintSeed}</p>
          </div>
          {selectedSkin.phase && (
            <div className="bg-slate-800/50 rounded-xl p-3 col-span-2">
              <p className="text-xs text-slate-400">Phase</p>
              <p className="font-bold">{selectedSkin.phase}</p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <button className="w-full btn-primary py-4 rounded-xl font-bold text-lg">
            💳 DMarket orqali sotib olish
          </button>
          <button 
            onClick={() => setShowBuyModal(false)}
            className="w-full py-3 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Bekor qilish
          </button>
        </div>
      </div>
    </div>
  );
};

export const WithdrawModal: React.FC = () => {
  const { userData, showWithdrawModal, setShowWithdrawModal, requestWithdraw } = useAppStore();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Click');
  const [account, setAccount] = useState('');
  
  if (!showWithdrawModal) return null;

  const handleSubmit = () => {
    if (amount && account) {
      requestWithdraw(parseInt(amount), method, account);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-end justify-center" 
      onClick={() => setShowWithdrawModal(false)}
    >
      <div 
        className="glass w-full max-w-lg rounded-t-3xl p-6 animate-slide-up" 
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-slate-600 rounded-full mx-auto mb-4" />
        
        <h3 className="font-display text-xl font-bold mb-4">💸 SBX yechib olish</h3>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm text-slate-400 block mb-2">Miqdor (SBX)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100"
              className="w-full bg-slate-800/50 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-purple-500 border border-slate-700"
            />
            <p className="text-xs text-slate-500 mt-1">Mavjud: {userData.sbx_balance} SBX</p>
          </div>
          
          <div>
            <label className="text-sm text-slate-400 block mb-2">To'lov usuli</label>
            <select 
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full bg-slate-800/50 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-purple-500 border border-slate-700"
            >
              <option>Click</option>
              <option>Payme</option>
              <option>USDT (TRC20)</option>
            </select>
          </div>
          
          <div>
            <label className="text-sm text-slate-400 block mb-2">Hisob raqam / Manzil</label>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="8600 1234 5678 9012"
              className="w-full bg-slate-800/50 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-purple-500 border border-slate-700"
            />
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <button 
            onClick={handleSubmit}
            className="w-full btn-primary py-4 rounded-xl font-bold text-lg"
          >
            💸 Yechib olish
          </button>
          <button 
            onClick={() => setShowWithdrawModal(false)}
            className="w-full py-3 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Bekor qilish
          </button>
        </div>
      </div>
    </div>
  );
};

export const DailyBonusToast: React.FC = () => {
  const { showDailyBonus, dailyBonusAmount } = useAppStore();
  
  if (!showDailyBonus) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-bounce-in">
      <div className="glass px-6 py-4 rounded-2xl flex items-center gap-3 border border-yellow-500/30">
        <span className="text-3xl">🎉</span>
        <div>
          <p className="font-bold text-yellow-400">Kunlik bonus olindi!</p>
          <p className="text-sm text-slate-300">+{dailyBonusAmount} SBX</p>
        </div>
      </div>
    </div>
  );
};
