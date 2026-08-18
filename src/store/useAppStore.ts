import { create } from "zustand";
import type { Transaction, BinItem, Account, Budget, User } from "@/types";

function authHeaders(): HeadersInit {
  const token = typeof window !== "undefined" ? localStorage.getItem("gazto_token") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

function computeBalance(accounts: Account[], transactions: Transaction[]): number {
  const accountsBase = accounts
    .filter((a) => !a.archived)
    .reduce((sum, a) => (a.type === "Credit Card" ? sum - a.balance : sum + a.balance), 0);
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  return accountsBase + income - expenses;
}

interface AppState {
  user: User | null;
  transactions: Transaction[];
  binItems: BinItem[];
  accounts: Account[];
  budgets: Budget[];
  loading: boolean;

  setUser: (user: User | null) => void;
  loadAllData: () => Promise<void>;

  addTransaction: (data: Omit<Transaction, "id" | "icon" | "iconClass">) => Promise<void>;
  updateTransaction: (id: number, data: Partial<Transaction>) => Promise<void>;
  moveToBin: (id: number) => Promise<void>;

  restoreFromBin: (id: number) => Promise<void>;
  deleteFromBin: (id: number) => Promise<void>;
  emptyBin: () => Promise<void>;

  addAccount: (data: Omit<Account, "id">) => Promise<void>;
  updateAccount: (id: number, data: Partial<Account>) => Promise<void>;
  archiveAccount: (id: number) => Promise<void>;
  restoreAccount: (id: number) => Promise<void>;

  upsertBudget: (budget: Budget) => Promise<void>;
  deleteBudget: (category: string) => Promise<void>;

  totalIncome: () => number;
  totalExpenses: () => number;
  balance: () => number;
  netBalance: () => number;
}

export const useAppStore = create<AppState>()((set, get) => ({
  user: null,
  transactions: [],
  binItems: [],
  accounts: [],
  budgets: [],
  loading: false,

  setUser: (user) => set({ user }),

  loadAllData: async () => {
    set({ loading: true });
    try {
      const [txRes, accRes, budRes, binRes] = await Promise.all([
        fetch("/api/transactions", { headers: authHeaders() }),
        fetch("/api/accounts", { headers: authHeaders() }),
        fetch("/api/budgets", { headers: authHeaders() }),
        fetch("/api/bin", { headers: authHeaders() }),
      ]);

      const [txData, accData, budData, binData] = await Promise.all([
        txRes.json(),
        accRes.json(),
        budRes.json(),
        binRes.json(),
      ]);

      set({
        transactions: Array.isArray(txData) ? txData : [],
        accounts: Array.isArray(accData) ? accData : [],
        budgets: Array.isArray(budData) ? budData : [],
        binItems: Array.isArray(binData) ? binData : [],
      });
    } catch (error) {
      console.error("loadAllData error:", error);
      set({ transactions: [], accounts: [], budgets: [], binItems: [] });
    } finally {
      set({ loading: false });
    }
  },

  // TRANSACTIONS

  addTransaction: async (data) => {
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        console.error("Add transaction failed:", result);
        return;
      }

      const normalized: Transaction = {
        id: result.id,
        title: result.title,
        category: result.category,
        date: result.date,
        amount: Number(result.amount),
        type: result.type,
        desc: result.desc ?? result.description ?? data.desc ?? "",
        icon: result.icon,
        iconClass: result.iconClass ?? result.icon_class ?? "",
      };

      set((s) => ({
        transactions: [normalized, ...s.transactions],
      }));
    } catch (error) {
      console.error("addTransaction error:", error);
    }
  },

  updateTransaction: async (id, data) => {
    await fetch(`/api/transactions/${id}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    set((s) => ({
      transactions: s.transactions.map((t) => t.id === id ? { ...t, ...data } : t),
    }));
  },

  moveToBin: async (id) => {
    const res = await fetch(`/api/transactions/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    const raw = await res.json();
    const binItem: BinItem = {
      id: raw.id,
      title: raw.title,
      category: raw.category,
      date: raw.date,
      amount: Number(raw.amount),
      type: raw.type,
      desc: raw.desc ?? raw.description ?? "",
      icon: raw.icon,
      iconClass: raw.iconClass ?? raw.icon_class ?? "",
      deletedAt: raw.deletedAt ?? raw.deleted_at ?? new Date().toISOString(),
    };
    set((s) => ({
      transactions: s.transactions.filter((t) => t.id !== id),
      binItems: [binItem, ...s.binItems],
    }));
  },

  restoreFromBin: async (id) => {
    const res = await fetch(`/api/bin/${id}`, {
      method: "POST",
      headers: authHeaders(),
    });
    const raw = await res.json();
    const tx: Transaction = {
      id: raw.id,
      title: raw.title,
      category: raw.category,
      date: raw.date,
      amount: Number(raw.amount),
      type: raw.type,
      desc: raw.desc ?? raw.description ?? "",
      icon: raw.icon,
      iconClass: raw.iconClass ?? raw.icon_class ?? "",
    };
    set((s) => ({
      binItems: s.binItems.filter((b) => b.id !== id),
      transactions: [tx, ...s.transactions],
    }));
  },

  deleteFromBin: async (id) => {
    await fetch(`/api/bin/${id}`, { method: "DELETE", headers: authHeaders() });
    set((s) => ({ binItems: s.binItems.filter((b) => b.id !== id) }));
  },

  emptyBin: async () => {
    await fetch("/api/bin", { method: "DELETE", headers: authHeaders() });
    set({ binItems: [] });
  },

  addAccount: async (data) => {
    const res = await fetch("/api/accounts", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    const account: Account = await res.json();
    set((s) => ({ accounts: [...s.accounts, account] }));
  },

  updateAccount: async (id, data) => {
    await fetch(`/api/accounts/${id}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    set((s) => ({
      accounts: s.accounts.map((a) => a.id === id ? { ...a, ...data } : a),
    }));
  },

  archiveAccount: async (id) => {
    await fetch(`/api/accounts/${id}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ archived: true }),
    });
    set((s) => ({
      accounts: s.accounts.map((a) => a.id === id ? { ...a, archived: true } : a),
    }));
  },

  restoreAccount: async (id) => {
    await fetch(`/api/accounts/${id}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ archived: false }),
    });
    set((s) => ({
      accounts: s.accounts.map((a) => a.id === id ? { ...a, archived: false } : a),
    }));
  },

  upsertBudget: async (budget) => {
    await fetch("/api/budgets", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(budget),
    });
    set((s) => {
      const exists = s.budgets.find((b) => b.category === budget.category);
      if (exists) {
        return { budgets: s.budgets.map((b) => b.category === budget.category ? budget : b) };
      }
      return { budgets: [...s.budgets, budget] };
    });
  },

  deleteBudget: async (category) => {
    await fetch(`/api/budgets?category=${encodeURIComponent(category)}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    set((s) => ({ budgets: s.budgets.filter((b) => b.category !== category) }));
  },

  totalIncome: () =>
    get().transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0),

  totalExpenses: () =>
    get().transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),

  balance: () => computeBalance(get().accounts, get().transactions),

  netBalance: () => computeBalance(get().accounts, get().transactions),
}));