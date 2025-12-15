import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserData, Skin, TabType, WithdrawRecord } from '@/types';
import { 
  HARVEST_COOLDOWN_MS, 
  HARVEST_CLICKS_REQUIRED,
  MIN_HARVEST_COINS,
  MAX_HARVEST_COINS,
  MIN_DAILY_BONUS,
  MAX_DAILY_BONUS,
  SKIN_DROP_CHANCE,
  MOCK_SKINS
} from '@/lib/constants';

interface AppState {
  // User data
  userData: UserData;
  isLoading: boolean;
  
  // UI state
  activeTab: TabType;
  favorites: string[];
  selectedSkin: Skin | null;
  showBuyModal: boolean;
  showWithdrawModal: boolean;
  
  // Tree state
  isShaking: boolean;
  showCoins: boolean;
  showParticles: boolean;
  earnedCoins: number | null;
  
  // Daily bonus
  showDailyBonus: boolean;
  dailyBonusAmount: number;
  
  // Actions
  setActiveTab: (tab: TabType) => void;
  toggleFavorite: (skinId: string) => void;
  setSelectedSkin: (skin: Skin | null) => void;
  setShowBuyModal: (show: boolean) => void;
  setShowWithdrawModal: (show: boolean) => void;
  
  // Tree actions
  handleTreeClick: () => void;
  checkTreePhase: () => void;
  
  // User actions
  claimDailyBonus: () => void;
  updateSteamTradeUrl: (url: string) => void;
  requestWithdraw: (amount: number, method: string, account: string) => void;
  
  // Helpers
  isHarvestReady: () => boolean;
  getTimeUntilHarvest: () => string | null;
}

const getRandomCoins = (min: number, max: number) => 
  Math.floor(Math.random() * (max - min + 1)) + min;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial user data
      userData: {
        id: '1',
        telegram_id: 'user123',
        sbx_balance: 150,
        tree_phase: 0,
        last_harvest: Date.now() - HARVEST_COOLDOWN_MS - 1000, // Ready to harvest
        clicks_left: HARVEST_CLICKS_REQUIRED,
        daily_claimed: null,
        earned_skins: [],
        withdraw_history: [],
        steam_trade_url: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      isLoading: false,
      
      // UI state
      activeTab: 'market',
      favorites: [],
      selectedSkin: null,
      showBuyModal: false,
      showWithdrawModal: false,
      
      // Tree state
      isShaking: false,
      showCoins: false,
      showParticles: false,
      earnedCoins: null,
      
      // Daily bonus
      showDailyBonus: false,
      dailyBonusAmount: 0,
      
      // Actions
      setActiveTab: (tab) => set({ activeTab: tab }),
      
      toggleFavorite: (skinId) => set((state) => ({
        favorites: state.favorites.includes(skinId)
          ? state.favorites.filter(id => id !== skinId)
          : [...state.favorites, skinId]
      })),
      
      setSelectedSkin: (skin) => set({ selectedSkin: skin }),
      setShowBuyModal: (show) => set({ showBuyModal: show }),
      setShowWithdrawModal: (show) => set({ showWithdrawModal: show }),
      
      // Tree actions
      handleTreeClick: () => {
        const state = get();
        const { userData } = state;
        
        if (userData.tree_phase === 0) {
          // Plant seed
          set({
            userData: { ...userData, tree_phase: 1 }
          });
          
          // Check if ready after animation
          setTimeout(() => {
            if (get().isHarvestReady()) {
              set({
                userData: { 
                  ...get().userData, 
                  tree_phase: 2, 
                  clicks_left: HARVEST_CLICKS_REQUIRED 
                }
              });
            }
          }, 2000);
        } else if (userData.tree_phase === 2 && userData.clicks_left > 0) {
          // Shake tree
          set({ isShaking: true });
          
          const newClicksLeft = userData.clicks_left - 1;
          set({
            userData: { ...userData, clicks_left: newClicksLeft }
          });
          
          setTimeout(() => set({ isShaking: false }), 500);
          
          if (newClicksLeft === 0) {
            // Harvest!
            setTimeout(() => {
              const coins = getRandomCoins(MIN_HARVEST_COINS, MAX_HARVEST_COINS);
              
              set({
                showCoins: true,
                showParticles: true,
                earnedCoins: coins,
                userData: {
                  ...get().userData,
                  sbx_balance: get().userData.sbx_balance + coins,
                  tree_phase: 0,
                  last_harvest: Date.now(),
                  clicks_left: HARVEST_CLICKS_REQUIRED
                }
              });
              
              setTimeout(() => {
                set({
                  showCoins: false,
                  showParticles: false,
                  earnedCoins: null
                });
              }, 2500);
            }, 600);
          }
        }
      },
      
      checkTreePhase: () => {
        const state = get();
        if (state.isHarvestReady() && state.userData.tree_phase === 1) {
          set({
            userData: {
              ...state.userData,
              tree_phase: 2,
              clicks_left: HARVEST_CLICKS_REQUIRED
            }
          });
        }
      },
      
      // User actions
      claimDailyBonus: () => {
        const state = get();
        const today = new Date().toDateString();
        
        if (state.userData.daily_claimed !== today) {
          const bonusCoins = getRandomCoins(MIN_DAILY_BONUS, MAX_DAILY_BONUS);
          const getSkin = Math.random() < SKIN_DROP_CHANCE;
          const randomSkin = MOCK_SKINS[Math.floor(Math.random() * 3) + 9];
          
          set({
            dailyBonusAmount: bonusCoins,
            showDailyBonus: true,
            userData: {
              ...state.userData,
              sbx_balance: state.userData.sbx_balance + bonusCoins,
              daily_claimed: today,
              earned_skins: getSkin 
                ? [...state.userData.earned_skins, randomSkin]
                : state.userData.earned_skins
            }
          });
          
          setTimeout(() => set({ showDailyBonus: false }), 3000);
        }
      },
      
      updateSteamTradeUrl: (url) => set((state) => ({
        userData: { ...state.userData, steam_trade_url: url }
      })),
      
      requestWithdraw: (amount, method, account) => {
        const state = get();
        const newWithdraw: WithdrawRecord = {
          id: Date.now().toString(),
          amount,
          date: new Date().toLocaleDateString(),
          status: 'pending',
          payment_method: method,
          account_number: account
        };
        
        set({
          userData: {
            ...state.userData,
            withdraw_history: [newWithdraw, ...state.userData.withdraw_history]
          },
          showWithdrawModal: false
        });
      },
      
      // Helpers
      isHarvestReady: () => {
        const { userData } = get();
        return Date.now() - userData.last_harvest > HARVEST_COOLDOWN_MS;
      },
      
      getTimeUntilHarvest: () => {
        const { userData } = get();
        const timePassed = Date.now() - userData.last_harvest;
        const timeLeft = HARVEST_COOLDOWN_MS - timePassed;
        
        if (timeLeft <= 0) return null;
        
        const hours = Math.floor(timeLeft / 3600000);
        const minutes = Math.floor((timeLeft % 3600000) / 60000);
        return `${hours}s ${minutes}d`;
      },
    }),
    {
      name: 'skinbozor-storage',
      partialize: (state) => ({
        userData: state.userData,
        favorites: state.favorites,
      }),
    }
  )
);
