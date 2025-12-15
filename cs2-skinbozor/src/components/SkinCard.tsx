import React from 'react';
import { Skin } from '@/types';
import { useAppStore } from '@/lib/store';
import { RARITY_COLORS } from '@/lib/constants';

interface SkinCardProps {
  skin: Skin;
}

export const SkinCard: React.FC<SkinCardProps> = ({ skin }) => {
  const { favorites, toggleFavorite, setSelectedSkin, setShowBuyModal } = useAppStore();
  const isFavorite = favorites.includes(skin.id);
  const rarityColor = RARITY_COLORS[skin.rarity] || RARITY_COLORS['Mil-Spec'];

  const handleClick = () => {
    setSelectedSkin(skin);
    setShowBuyModal(true);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(skin.id);
  };

  return (
    <div
      onClick={handleClick}
      className="skin-card rounded-2xl p-3 cursor-pointer"
    >
      <div className={`relative aspect-square rounded-xl bg-gradient-to-br ${rarityColor} p-0.5 mb-2`}>
        <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
          <img 
            src={skin.image} 
            alt={skin.name}
            className="w-full h-full object-contain p-2"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%231a1a2e" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%23a855f7" font-size="12">CS2</text></svg>';
            }}
          />
        </div>
        <button
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-lg hover:scale-110 transition-transform"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <h3 className="font-semibold text-sm truncate">{skin.name}</h3>
      <p className="text-xs text-slate-400">{skin.condition}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="font-bold text-green-400">${skin.price.toFixed(2)}</span>
        <span className="text-xs text-slate-500">Float: {skin.float}</span>
      </div>
    </div>
  );
};
