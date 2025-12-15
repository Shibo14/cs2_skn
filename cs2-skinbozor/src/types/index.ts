export interface Skin {
  id: string;
  name: string;
  price: number;
  condition: string;
  float: number;
  phase?: string;
  paintSeed: number;
  image: string;
  category: string;
  rarity: 'Consumer' | 'Industrial' | 'Mil-Spec' | 'Restricted' | 'Classified' | 'Covert' | 'Contraband';
}

export interface UserData {
  id: string;
  telegram_id: string;
  username?: string;
  sbx_balance: number;
  tree_phase: number;
  last_harvest: number;
  clicks_left: number;
  daily_claimed: string | null;
  earned_skins: Skin[];
  withdraw_history: WithdrawRecord[];
  steam_trade_url: string;
  created_at: string;
  updated_at: string;
}

export interface WithdrawRecord {
  id: string;
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'rejected';
  payment_method: string;
  account_number: string;
}

export interface TreeState {
  phase: 0 | 1 | 2;
  clicksLeft: number;
  lastHarvest: number;
}

export type TabType = 'market' | 'tree' | 'profile' | 'favorites';

export interface PriceCategory {
  name: string;
  min: number;
  max: number;
}
