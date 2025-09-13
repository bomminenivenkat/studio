import {
  UtensilsCrossed,
  Plane,
  Receipt,
  ShoppingCart,
  Ticket,
  HeartPulse,
  Car,
  Landmark,
} from 'lucide-react';
import type { Transaction, Category, Budget } from './types';

export const spendingCategories: Category[] = [
  { name: 'Food', icon: UtensilsCrossed },
  { name: 'Travel', icon: Plane },
  { name: 'Bills', icon: Receipt },
  { name: 'Shopping', icon: ShoppingCart },
  { name: 'Entertainment', icon: Ticket },
  { name: 'Health', icon: HeartPulse },
  { name: 'Transport', icon: Car },
  { name: 'Income', icon: Landmark },
];

export const mockTransactions: Transaction[] = [
  { id: '1', type: 'income', category: 'Income', amount: 3500, date: new Date(new Date().setDate(1)).toISOString().split('T')[0], description: 'Monthly Salary' },
  { id: '2', type: 'expense', category: 'Food', amount: 75.5, date: new Date(new Date().setDate(2)).toISOString().split('T')[0], description: 'Groceries' },
  { id: '3', type: 'expense', category: 'Transport', amount: 30, date: new Date(new Date().setDate(3)).toISOString().split('T')[0], description: 'Gasoline' },
  { id: '4', type: 'expense', category: 'Bills', amount: 120, date: new Date(new Date().setDate(5)).toISOString().split('T')[0], description: 'Electricity Bill' },
  { id: '5', type: 'expense', category: 'Entertainment', amount: 45, date: new Date(new Date().setDate(7)).toISOString().split('T')[0], description: 'Movie tickets' },
  { id: '6', type: 'expense', category: 'Shopping', amount: 200, date: new Date(new Date().setDate(10)).toISOString().split('T')[0], description: 'New shoes' },
  { id: '7', type: 'expense', category: 'Food', amount: 25, date: new Date(new Date().setDate(12)).toISOString().split('T')[0], description: 'Lunch with colleagues' },
  { id: '8', type: 'expense', category: 'Health', amount: 60, date: new Date(new Date().setDate(15)).toISOString().split('T')[0], description: 'Pharmacy' },
  { id: '9', type: 'expense', category: 'Travel', amount: 500, date: new Date(new Date().setDate(18)).toISOString().split('T')[0], description: 'Weekend trip' },
  { id: '10', type: 'expense', category: 'Food', amount: 150, date: new Date(new Date().setDate(22)).toISOString().split('T')[0], description: 'Weekly Groceries' },
];

export const mockBudgets: Budget[] = [
  { category: 'Food', amount: 500 },
  { category: 'Travel', amount: 600 },
  { category: 'Bills', amount: 250 },
  { category: 'Shopping', amount: 300 },
  { category: 'Entertainment', amount: 150 },
  { category: 'Health', amount: 100 },
  { category: 'Transport', amount: 150 },
];
