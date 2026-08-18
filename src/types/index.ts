export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: TransactionType;
  desc: string;
  icon: string;
  iconClass: string;
}

export interface BinItem extends Transaction {
  deletedAt: string;
}

export interface Account {
  id: number;
  name: string;
  type: "Savings" | "Checking" | "Credit Card" | "Cash";
  balance: number;
  group: "savings" | "charges" | "credit";
  archived?: boolean;
}

export interface Budget {
  category: string;
  limit: number;
}

export interface User {
  name: string;
  email: string;
}
