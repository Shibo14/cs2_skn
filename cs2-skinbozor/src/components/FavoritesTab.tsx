import React from 'react';
import { useAppStore } from '@/lib/store';
import { SkinCard } from './SkinCard';
import { MOCK_SKINS } from '@/lib/constants';

export const FavoritesTab: React.FC = () => {
  const { favorites } = useAppStore();
  const favoriteSkins = MOCK_SKINS.filter(s => favorites.includes(s.id));

  return (
    <div className="py-4 space-y-4">
      <h2 className="font-display text-2xl font-bold">❤️ Sevimlilar</h2>
      
      {favorites.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-5xl mb-4">💔</p>
          <p className="text-slate-300 text-lg">Sevimli skinlar yo'q</p>
          <p className="text-sm text-slate-500 mt-2">Skinlarni ❤️ bosib qo'shing</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {favoriteSkins.map(skin => (
            <SkinCard key={skin.id} skin={skin} />
          ))}
        </div>
      )}
    </div>
  );
};
