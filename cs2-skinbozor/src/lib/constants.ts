import { Skin, PriceCategory } from '@/types';

export const PRICE_CATEGORIES: PriceCategory[] = [
  { name: 'Hammasi', min: 0, max: Infinity },
  { name: '$0-$10', min: 0, max: 10 },
  { name: '$10-$50', min: 10, max: 50 },
  { name: '$50-$200', min: 50, max: 200 },
  { name: '$200-$500', min: 200, max: 500 },
  { name: '$500+', min: 500, max: Infinity },
];

export const HARVEST_COOLDOWN_MS = 8 * 60 * 60 * 1000; // 8 hours
export const HARVEST_CLICKS_REQUIRED = 3;
export const MIN_HARVEST_COINS = 10;
export const MAX_HARVEST_COINS = 50;
export const MIN_DAILY_BONUS = 5;
export const MAX_DAILY_BONUS = 30;
export const SKIN_DROP_CHANCE = 0.1; // 10%

export const MOCK_SKINS: Skin[] = [
  { id: '1', name: 'AK-47 | Asiimov', price: 45.99, condition: 'Field-Tested', float: 0.25, paintSeed: 342, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEm1Rd6dd2j6fE9Nqt2wfi-ENtZG-lI4WRdA46ZlzR-FDqxL_t0J-4upjBn3VlsnQ8pSGKz-o_ig', category: 'Rifles', rarity: 'Covert' },
  { id: '2', name: 'AWP | Dragon Lore', price: 1899.00, condition: 'Factory New', float: 0.01, paintSeed: 661, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJK9cyzhr-KmsjwPKvBmm5u5cB1g_zMu4qg2wK3-UBuZzv0IY-UdAc2NQzR-lK5w-i-gZC6vp2bwCFj6D5iuygSQNT8cg', category: 'Snipers', rarity: 'Covert' },
  { id: '3', name: 'Karambit | Fade', price: 1250.00, condition: 'Factory New', float: 0.009, phase: '90/10', paintSeed: 412, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf2PLacDBA5ciJl4G0m_7zO6-fwjgIuJd13r-S99us0Q3m-0ptYTzyJdeSJlM_MQCG_Ae2k-7q0cC4vpXKzCZhvyEi7SuIykflgx9Ka-A', category: 'Knives', rarity: 'Covert' },
  { id: '4', name: 'M4A4 | Howl', price: 2100.00, condition: 'Minimal Wear', float: 0.08, paintSeed: 556, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhjxszFJTwT09S5g4yCkP_gDLfQhFRB4MRij7v--YXygED6-kRkZ233LNTEdQA2ZlnW_VS7yObs18TvvsnKySQ27yYn7S3fzRHigx9Ia-Fd0-PdVxzAULneDm55', category: 'Rifles', rarity: 'Contraband' },
  { id: '5', name: 'Glock-18 | Fade', price: 380.00, condition: 'Factory New', float: 0.02, paintSeed: 789, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0Ob3djFN79eJnY6PnvD7DLbUkmJE5Yt3j7jF9NWi0ADkrkNtZGihJ4PEcAQ2Y1GD-VS5xOi5gMK6uszKzHMy6Cgh4CqMnRewhxpPaONxhqPJGVuNAv_bBLK4sw', category: 'Pistols', rarity: 'Restricted' },
  { id: '6', name: 'USP-S | Kill Confirmed', price: 89.99, condition: 'Field-Tested', float: 0.22, paintSeed: 123, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8jgOrzUhFRe-sR_jez--YXygECLphQ5Zjz3JteVdgU6aF3T-VK8xu7shZW97c7MnSM1uXIn4XbdzhHkhQYMMLK0W6yYHA', category: 'Pistols', rarity: 'Covert' },
  { id: '7', name: 'Desert Eagle | Blaze', price: 420.00, condition: 'Factory New', float: 0.008, paintSeed: 234, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposr-kLAtl7PLZTjlH7du6kb-FlvD1DLfYkWNFpsZz3-2R9t-h2gex_0NvZGylJNSUIAY4Zl_Y-1K4wOy918Dpuc6cm3Rhv3N35XaPyRy1hBtKbOJxxavJFiUXQvwBOA', category: 'Pistols', rarity: 'Restricted' },
  { id: '8', name: 'Butterfly Knife | Doppler', price: 890.00, condition: 'Factory New', float: 0.01, phase: 'Phase 2', paintSeed: 567, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf0ebcZThQ6tCvq4GGqOT1I6vZn3lU18h0juDU-MLwjFCLqhJrMW3ycYWRdAVtYl2F8wPrxu3mhcC0tZ6f1zI97REJKFNp', category: 'Knives', rarity: 'Covert' },
  { id: '9', name: 'AK-47 | Fire Serpent', price: 750.00, condition: 'Field-Tested', float: 0.18, paintSeed: 890, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhnwMzJemkV0966m4-PhOf7Ia_ummJW4NE_3r6X9o6g0QHk_0VtZW2lcoeVcw85NVvR_Vm6we3t1pG-tcnNmnUyuCEj5S2MmUPl0RlKbeNq1PWBEA', category: 'Rifles', rarity: 'Covert' },
  { id: '10', name: 'P250 | Muertos', price: 2.50, condition: 'Factory New', float: 0.03, paintSeed: 111, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpopuP1FABz7P_bdjNO4t24k7-KgOfLP7LWnn8f7cEl2LiWrd_03QTh-UJrZW2lJNSXcFI_aFvT_la8xLrv15-6v5_PyXNgsyR2sHiJnEOyhRtNcKUx0qaBVYGl', category: 'Pistols', rarity: 'Classified' },
  { id: '11', name: 'AWP | Asiimov', price: 95.00, condition: 'Battle-Scarred', float: 0.52, paintSeed: 444, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0mvLwOq7cqWdQ689j3uzAot-j3wfl80BvZ2n7I4KVdVU8M1_R-Fa3k-bphcS4v5nXzyRh7CtxsCmOmEG11xpSLrs4kPjnVA', category: 'Snipers', rarity: 'Covert' },
  { id: '12', name: 'M4A1-S | Hyper Beast', price: 45.00, condition: 'Minimal Wear', float: 0.10, paintSeed: 222, image: 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alDL_UhFRd4cJ5nqeT9t6n3FHkr0ZlYDrzJYfEIVJoNlqB_FC7wLzo18PpupXIzHFnvyZ3tHjZzRXihBoMMLLKC6SLVA', category: 'Rifles', rarity: 'Covert' },
];

export const RARITY_COLORS: Record<string, string> = {
  'Consumer': 'from-gray-400 to-gray-600',
  'Industrial': 'from-blue-300 to-blue-500',
  'Mil-Spec': 'from-blue-500 to-blue-700',
  'Restricted': 'from-purple-500 to-indigo-600',
  'Classified': 'from-pink-500 to-purple-600',
  'Covert': 'from-red-500 to-pink-600',
  'Contraband': 'from-orange-500 to-red-600',
};
