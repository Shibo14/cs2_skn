import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types for Supabase
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          telegram_id: string;
          username: string | null;
          sbx_balance: number;
          tree_phase: number;
          last_harvest: string;
          clicks_left: number;
          daily_claimed: string | null;
          steam_trade_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          telegram_id: string;
          username?: string | null;
          sbx_balance?: number;
          tree_phase?: number;
          last_harvest?: string;
          clicks_left?: number;
          daily_claimed?: string | null;
          steam_trade_url?: string | null;
        };
        Update: {
          sbx_balance?: number;
          tree_phase?: number;
          last_harvest?: string;
          clicks_left?: number;
          daily_claimed?: string | null;
          steam_trade_url?: string | null;
          updated_at?: string;
        };
      };
      earned_skins: {
        Row: {
          id: string;
          user_id: string;
          skin_id: string;
          skin_name: string;
          skin_image: string;
          earned_at: string;
        };
        Insert: {
          user_id: string;
          skin_id: string;
          skin_name: string;
          skin_image: string;
        };
      };
      withdrawals: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          payment_method: string;
          account_number: string;
          status: 'pending' | 'completed' | 'rejected';
          created_at: string;
          processed_at: string | null;
        };
        Insert: {
          user_id: string;
          amount: number;
          payment_method: string;
          account_number: string;
          status?: 'pending';
        };
      };
    };
  };
}
