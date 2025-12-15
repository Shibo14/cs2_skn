import React from 'react';
import { useAppStore } from '@/lib/store';

export const ProfileTab: React.FC = () => {
  const { userData, updateSteamTradeUrl, setShowWithdrawModal } = useAppStore();

  return (
    <div className="py-4 space-y-4">
      <div className="glass rounded-2xl p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-2xl">
            👤
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">@{userData.telegram_id}</h2>
            <p className="text-slate-400">Telegram foydalanuvchi</p>
          </div>
        </div>
      </div>

      {/* Balance Card */}
      <div className="glass rounded-2xl p-4">
        <h3 className="font-semibold mb-3">💰 Balans</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-2xl">
              💎
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-400">{userData.sbx_balance} SBX</p>
              <p className="text-sm text-slate-400">~${(userData.sbx_balance * 0.01).toFixed(2)} USD</p>
            </div>
          </div>
          <button 
            onClick={() => setShowWithdrawModal(true)}
            className="btn-primary px-4 py-2 rounded-xl font-semibold"
          >
            Yechib olish
          </button>
        </div>
      </div>

      {/* Steam Trade URL */}
      <div className="glass rounded-2xl p-4">
        <h3 className="font-semibold mb-3">🎮 Steam Trade URL</h3>
        <input
          type="text"
          value={userData.steam_trade_url}
          onChange={(e) => updateSteamTradeUrl(e.target.value)}
          placeholder="https://steamcommunity.com/tradeoffer/..."
          className="w-full bg-slate-800/50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-purple-500 border border-slate-700"
        />
      </div>

      {/* Earned Skins */}
      <div className="glass rounded-2xl p-4">
        <h3 className="font-semibold mb-3">🎁 Olingan skinlar ({userData.earned_skins.length})</h3>
        {userData.earned_skins.length === 0 ? (
          <p className="text-slate-400 text-center py-4">Hali skinlar yo'q</p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {userData.earned_skins.map((skin, idx) => (
              <div key={idx} className="aspect-square rounded-xl bg-slate-800/50 p-2 border border-slate-700">
                <img src={skin.image} alt={skin.name} className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Withdraw History */}
      <div className="glass rounded-2xl p-4">
        <h3 className="font-semibold mb-3">📜 Yechib olish tarixi</h3>
        {userData.withdraw_history.length === 0 ? (
          <p className="text-slate-400 text-center py-4">Hali yechib olishlar yo'q</p>
        ) : (
          <div className="space-y-2">
            {userData.withdraw_history.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between bg-slate-800/50 rounded-xl p-3">
                <div>
                  <p className="font-semibold">{item.amount} SBX</p>
                  <p className="text-xs text-slate-400">{item.date}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  item.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {item.status === 'completed' ? '✓ Bajarildi' : '⏳ Kutilmoqda'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
