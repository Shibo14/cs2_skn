import React, { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { SeedSVG, GrowingTreeSVG, FruitTreeSVG, FloatingCoins, Particles } from './TreeSVG';

export const TreeTab: React.FC = () => {
  const {
    userData,
    isShaking,
    showCoins,
    showParticles,
    earnedCoins,
    handleTreeClick,
    checkTreePhase,
    isHarvestReady,
    getTimeUntilHarvest,
  } = useAppStore();

  useEffect(() => {
    checkTreePhase();
    const interval = setInterval(checkTreePhase, 60000);
    return () => clearInterval(interval);
  }, [checkTreePhase]);

  return (
    <div className="py-4 flex flex-col items-center">
      <h2 className="font-display text-2xl font-bold mb-2">Daraxtingiz</h2>
      <p className="text-slate-400 text-center mb-4 text-sm">
        {userData.tree_phase === 0 && "🌱 Daraxtni o'stirish uchun bosing!"}
        {userData.tree_phase === 1 && "🌿 Daraxt o'sib chiqmoqda..."}
        {userData.tree_phase === 2 && `🍎 Mevalarni yig'ing! (${userData.clicks_left} ta bosish qoldi)`}
      </p>
      
      {/* Time until harvest */}
      {!isHarvestReady() && userData.tree_phase === 1 && (
        <div className="glass px-4 py-2 rounded-xl mb-4">
          <p className="text-sm text-slate-300">
            ⏰ Keyingi hosil: <span className="text-yellow-400 font-bold">{getTimeUntilHarvest()}</span>
          </p>
        </div>
      )}

      {/* Tree Container */}
      <div 
        onClick={handleTreeClick}
        className={`relative tree-area w-full max-w-xs aspect-square rounded-3xl flex items-center justify-center cursor-pointer transition-all border border-purple-500/20 ${
          userData.tree_phase === 2 ? 'animate-glow-pulse' : ''
        }`}
      >
        {/* Tree Animation */}
        <div className="relative z-10">
          {userData.tree_phase === 0 && (
            <div className="animate-bounce-in">
              <SeedSVG className="w-40 h-48" />
              <p className="text-center text-sm font-semibold mt-2 text-amber-400">
                👆 Bosing - Urug' eking
              </p>
            </div>
          )}
          
          {userData.tree_phase === 1 && (
            <div className="animate-bounce-in">
              <GrowingTreeSVG className="w-44 h-56" />
              <p className="text-center text-sm font-semibold text-green-400">
                🌿 O'sib chiqmoqda...
              </p>
            </div>
          )}
          
          {userData.tree_phase === 2 && (
            <div>
              <FruitTreeSVG className="w-52 h-64" isShaking={isShaking} />
              <p className="text-center text-sm font-semibold text-yellow-400 mt-2">
                👆 {userData.clicks_left} marta bosing!
              </p>
            </div>
          )}
        </div>

        {/* Floating Coins Animation */}
        <FloatingCoins show={showCoins} />
        
        {/* Particles */}
        <Particles active={showParticles} />
        
        {/* Earned Coins Display */}
        {earnedCoins !== null && (
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 animate-bounce-in z-20">
            <div className="glass px-6 py-3 rounded-2xl border border-yellow-500/50">
              <p className="text-2xl font-bold text-yellow-400">+{earnedCoins} SBX!</p>
            </div>
          </div>
        )}
      </div>

      {/* Tree Stats */}
      <div className="w-full max-w-sm mt-6 glass rounded-2xl p-4">
        <h3 className="font-semibold mb-3 text-lg">📊 Daraxt statistikasi</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-800/50 rounded-xl p-3">
            <p className="text-xs text-slate-400">Holat</p>
            <p className="font-bold text-base">
              {userData.tree_phase === 0 && '🌱 Urug\''}
              {userData.tree_phase === 1 && '🌿 O\'sish'}
              {userData.tree_phase === 2 && '🍎 Tayyor'}
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3">
            <p className="text-xs text-slate-400">Bosishlar</p>
            <p className="font-bold text-base">{userData.clicks_left}/3</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3 col-span-2">
            <p className="text-xs text-slate-400">Keyingi hosil</p>
            <p className="font-bold text-base">
              {userData.tree_phase === 2 ? '✅ Hozir yig\'ing!' : 
               userData.tree_phase === 0 ? '🌱 Avval eking' :
               isHarvestReady() ? '✅ Tayyor!' : `⏰ ${getTimeUntilHarvest()}`}
            </p>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="w-full max-w-sm mt-4 glass rounded-2xl p-4">
        <h3 className="font-semibold mb-2">📖 Qanday ishlaydi?</h3>
        <ol className="text-sm text-slate-300 space-y-1">
          <li>1. Urug'ni eking (bir marta bosing)</li>
          <li>2. 8 soat kuting - daraxt o'sadi</li>
          <li>3. Mevalar tayyor bo'lganda 3 marta bosing</li>
          <li>4. 10-50 SBX oling! 🎉</li>
        </ol>
      </div>
    </div>
  );
};
