import type { Transaction, Account, Budget } from "@/types";
import {
  ShoppingCart,
  Clapperboard,
  ReceiptText,
  GraduationCap,
  Utensils,
  HeartPulse,
  Gift,
  ShieldCheck,
  PawPrint,
  PlaneTakeoff,
  ShoppingBasket,
  BanknoteArrowDown,
  PiggyBank,
  HandCoins,
  type LucideIcon,
} from "lucide-react";

import { LayoutDashboard } from "lucide-react";
const SquaresExclude: LucideIcon = LayoutDashboard;

export const CATEGORIES = [
  "Grocery Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Education",
  "Food",
  "Health & Wellness",
  "Investments",
  "Gift/Donation",
  "Insurance",
  "Pets",
  "Travel",
  "Groceries",
  "Salary/Wages",
  "Savings interest",
  "Others",
];

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Grocery Shopping":  ShoppingCart,
  "Entertainment":     Clapperboard,
  "Bills & Utilities": ReceiptText,
  "Education":         GraduationCap,
  "Food":              Utensils,
  "Health & Wellness": HeartPulse,
  "Investments":       SquaresExclude,
  "Gift/Donation":     Gift,
  "Insurance":         ShieldCheck,
  "Pets":              PawPrint,
  "Travel":            PlaneTakeoff,
  "Groceries":         ShoppingBasket,
  "Salary/Wages":      PiggyBank,
  "Savings interest":  HandCoins,
  "Others":            BanknoteArrowDown,
};

export const CATEGORY_COLORS: Record<string, string> = {
  "Grocery Shopping":  "bg-red-100",
  "Entertainment":     "bg-blue-100",
  "Bills & Utilities": "bg-red-100",
  "Education":         "bg-blue-100",
  "Food":              "bg-amber-100",
  "Health & Wellness": "bg-green-100",
  "Investments":       "bg-blue-100",
  "Gift/Donation":     "bg-green-100",
  "Insurance":         "bg-blue-100",
  "Pets":              "bg-amber-100",
  "Travel":            "bg-blue-100",
  "Groceries":         "bg-amber-100",
  "Salary/Wages":      "bg-green-100",
  "Savings interest":  "bg-blue-100",
  "Others":            "bg-blue-100",
};

export const SEED_TRANSACTIONS: Transaction[] = [
  { id: 1,  title: "Grocery Shopping",  category: "Grocery Shopping",  date: "2024-10-24", amount: 150,  type: "expense", desc: "Weekly groceries",  icon: "Grocery Shopping",  iconClass: "bg-red-100"   },
  { id: 2,  title: "Monthly Salary",    category: "Salary/Wages",      date: "2024-10-26", amount: 3000, type: "income",  desc: "Monthly paycheck", icon: "Salary/Wages",      iconClass: "bg-green-100" },
  { id: 3,  title: "Bills & Utilities", category: "Bills & Utilities",  date: "2024-10-27", amount: 80,   type: "expense", desc: "Electricity",       icon: "Bills & Utilities", iconClass: "bg-red-100"   },
  { id: 4,  title: "Monthly Salary",    category: "Salary/Wages",      date: "2024-11-03", amount: 1200, type: "income",  desc: "Bonus",             icon: "Salary/Wages",      iconClass: "bg-green-100" },
  { id: 5,  title: "Savings interest",  category: "Savings interest",   date: "2024-11-05", amount: 500,  type: "income",  desc: "Bank interest",    icon: "Savings interest",  iconClass: "bg-blue-100"  },
  { id: 6,  title: "Bills & Utilities", category: "Bills & Utilities",  date: "2024-11-06", amount: 100,  type: "expense", desc: "Internet bill",     icon: "Bills & Utilities", iconClass: "bg-red-100"   },
  { id: 7,  title: "Groceries",         category: "Groceries",          date: "2024-11-07", amount: 300,  type: "expense", desc: "Monthly run",       icon: "Groceries",         iconClass: "bg-amber-100" },
  { id: 8,  title: "Salary/Wages",      category: "Salary/Wages",      date: "2024-11-11", amount: 1200, type: "income",  desc: "Freelance",         icon: "Salary/Wages",      iconClass: "bg-green-100" },
  { id: 9,  title: "Bills & Utilities", category: "Bills & Utilities",  date: "2024-11-12", amount: 60,   type: "expense", desc: "Cable TV",          icon: "Bills & Utilities", iconClass: "bg-red-100"   },
  { id: 10, title: "Food",              category: "Food",               date: "2024-11-13", amount: 120,  type: "expense", desc: "Dining out",        icon: "Food",              iconClass: "bg-amber-100" },
  { id: 11, title: "Entertainment",     category: "Entertainment",      date: "2024-11-14", amount: 50,   type: "expense", desc: "Cinema tickets",    icon: "Entertainment",     iconClass: "bg-blue-100"  },
];

export const SEED_ACCOUNTS: Account[] = [
  { id: 1, name: "BPI Savings", type: "Savings",     balance: 80000,  group: "savings" },
  { id: 2, name: "BDO Savings", type: "Savings",     balance: 200000, group: "charges" },
  { id: 3, name: "Maribank",    type: "Savings",     balance: 10000,  group: "charges" },
  { id: 4, name: "Maya Bank",   type: "Credit Card", balance: 30000,  group: "credit"  },
];

export const SEED_BUDGETS: Budget[] = [
  { category: "Bills & Utilities", limit: 1300 },
  { category: "Food",              limit: 800  },
  { category: "Groceries",         limit: 1500 },
];
