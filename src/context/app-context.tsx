"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import type { Transaction, Budget } from '@/lib/types';
import { mockTransactions, mockBudgets } from '@/lib/data';

interface AppContextType {
  transactions: Transaction[];
  budgets: Budget[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateBudget: (budget: Budget) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(mockBudgets);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: (transactions.length + 1).toString() };
    setTransactions(prev => [newTransaction, ...prev]);
  };
  
  const updateBudget = (updatedBudget: Budget) => {
    setBudgets(prevBudgets => 
      prevBudgets.map(b => b.category === updatedBudget.category ? updatedBudget : b)
    );
  };

  return (
    <AppContext.Provider value={{ transactions, budgets, addTransaction, updateBudget }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
