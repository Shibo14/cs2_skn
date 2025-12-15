import React, { useState } from 'react';
import { SkinCard } from './SkinCard';
import { MOCK_SKINS, PRICE_CATEGORIES } from '@/lib/constants';

export const MarketTab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const filteredSkins = MOCK_SKINS.filter(skin => {
    const cat = PRICE_CATEGORIES[selectedCategory];
    return skin.price >= cat.min && skin.price < cat.max;
  });

  return (
    <div className="py-4 space-y-4">
      <h2 className="font-display text-2xl font-bold">Skin Bozori</h2>
      
      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {PRICE_CATEGORIES.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(idx)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap font-semibold transition-all ${
              selectedCategory === idx
                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 shadow-lg shadow-purple-500/30'
                : 'glass hover:bg-purple-900/30'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Skin Grid */}
      <div className="grid grid-cols-2 gap-3">
        {filteredSkins.map(skin => (
          <SkinCard key={skin.id} skin={skin} />
        ))}
      </div>
    </div>
  );
};
