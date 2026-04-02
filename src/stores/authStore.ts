import { create } from 'zustand';

export type Transaction = {
  id: number;
  description: string;
  amount: number;
};

type AuthState = {
  isAuthenticated: boolean;
  user: { id: string; name: string } | null;
  login: (user: { id: string; name: string }) => void;
  logout: () => void;
  authenticate: (email: string, password: string) => boolean;
  balance: number;
  transactions: Transaction[];
  addTransaction: (description: string, amount: number) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
  authenticate: (email, password) => {
    if (email === 'admin@onda-finance.com' && password === 'password123') {
      set({ isAuthenticated: true, user: { id: '1', name: 'Admin' } });
      return true;
    }
    return false;
  },
  balance: 20000,
  transactions: [
    { id: 1, description: 'Depósito inicial', amount: 20000 },
    { id: 2, description: 'Compra no mercado', amount: -150 },
    { id: 3, description: 'Transferência recebida', amount: 500 },
  ],
  addTransaction: (description, amount) =>
    set((state) => ({
      transactions: [
        ...state.transactions,
        { id: Date.now(), description, amount },
      ],
      balance: state.balance + amount,
    })),
}));