import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Currency = 'BRL' | 'USD' | 'EUR';

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'conversion' | 'transfer';
  amount: number;
  currency: Currency;
  title: string;
  date: string;
  iconType: 'bank' | 'merchant' | 'conversion';
}

export interface User {
  name: string;
  email: string;
}

export interface Balances {
  BRL: number;
  USD: number;
  EUR: number;
}

interface AppState {
  user: User | null;
  balances: Balances;
  investedBalance: number;
  transactions: Transaction[];
  
  // Actions
  login: (user: User) => void;
  logout: () => void;
  register: (user: User) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  convertCurrency: (from: Currency, to: Currency, amountFrom: number, amountTo: number, rate: number) => boolean;
  depositBRL: (amount: number) => void;
  buyInvestment: (amount: number, assetName: string, currency: Currency) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      balances: {
        BRL: 0,
        USD: 0,
        EUR: 0,
      },
      investedBalance: 0,
      transactions: [],

      login: (user) => set({ user }),
      
      logout: () => set({ user: null, balances: { BRL: 0, USD: 0, EUR: 0 }, investedBalance: 0, transactions: [] }),
      
      register: (user) => {
        // Welcome bonus for new accounts
        const welcomeTransaction: Transaction = {
          id: Math.random().toString(36).substring(7),
          type: 'deposit',
          amount: 5000,
          currency: 'BRL',
          title: 'Bônus de Boas Vindas',
          date: new Date().toISOString(),
          iconType: 'bank'
        };

        set({ 
          user, 
          balances: { BRL: 5000, USD: 0, EUR: 0 },
          transactions: [welcomeTransaction]
        });
      },

      addTransaction: (tx) => {
        const newTx: Transaction = {
          ...tx,
          id: Math.random().toString(36).substring(7),
          date: new Date().toISOString()
        };
        set((state) => ({ transactions: [newTx, ...state.transactions] }));
      },

      convertCurrency: (from, to, amountFrom, amountTo, rate) => {
        const state = get();
        if (state.balances[from] < amountFrom) {
          return false; // Insufficient funds
        }

        const newTx: Transaction = {
          id: Math.random().toString(36).substring(7),
          type: 'conversion',
          amount: -amountFrom, // Visual purpose
          currency: from,
          title: `Conversão ${from} para ${to}`,
          date: new Date().toISOString(),
          iconType: 'conversion'
        };

        set((state) => ({
          balances: {
            ...state.balances,
            [from]: state.balances[from] - amountFrom,
            [to]: state.balances[to] + amountTo
          },
          transactions: [newTx, ...state.transactions]
        }));

        return true;
      },

      depositBRL: (amount) => {
        const state = get();
        const newTx: Transaction = {
          id: Math.random().toString(36).substring(7),
          type: 'deposit',
          amount: amount,
          currency: 'BRL',
          title: 'Depósito via PIX',
          date: new Date().toISOString(),
          iconType: 'bank'
        };

        set((state) => ({
          balances: {
            ...state.balances,
            BRL: state.balances.BRL + amount
          },
          transactions: [newTx, ...state.transactions]
        }));
      },

      buyInvestment: (amount, assetName, currency) => {
        const state = get();
        if (state.balances[currency] < amount) {
          return false;
        }

        const newTx: Transaction = {
          id: Math.random().toString(36).substring(7),
          type: 'withdrawal',
          amount: -amount,
          currency: currency,
          title: `Investimento: ${assetName}`,
          date: new Date().toISOString(),
          iconType: 'merchant'
        };

        // Convert the investment to a normalized USD equivalent for tracking if needed,
        // or just add it to a generic investedBalance (simulated as USD here).
        const investmentInUsd = currency === 'BRL' ? amount / 5 : currency === 'EUR' ? amount * 1.1 : amount;

        set((state) => ({
          balances: {
            ...state.balances,
            [currency]: state.balances[currency] - amount
          },
          investedBalance: state.investedBalance + investmentInUsd,
          transactions: [newTx, ...state.transactions]
        }));

        return true;
      }
    }),
    {
      name: 'zenith-storage', // key in local storage
    }
  )
);
