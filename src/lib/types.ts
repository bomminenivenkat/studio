import type { LucideIcon } from "lucide-react";

export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  category: Category['name'];
  amount: number;
  date: string;
  description: string;
};

export type Category = {
  name: string;
  icon: LucideIcon;
};

export type Budget = {
  category: Category['name'];
  amount: number;
};
