"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useAppContext } from '@/context/app-context';
import { useMemo } from 'react';

export function BudgetProgress() {
  const { budgets, transactions } = useAppContext();
  
  const budgetStatus = useMemo(() => {
    return budgets.map(budget => {
      const spent = transactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);
      const progress = (spent / budget.amount) * 100;
      return { ...budget, spent, progress };
    });
  }, [budgets, transactions]);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Goals</CardTitle>
        <CardDescription>Your monthly spending goals.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgetStatus.length > 0 ? (
          budgetStatus.map((budget) => (
          <div key={budget.category}>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">{budget.category}</span>
              <span className="text-sm text-muted-foreground">
                ${budget.spent.toLocaleString()} / ${budget.amount.toLocaleString()}
              </span>
            </div>
            <Progress value={budget.progress} className="h-2" />
          </div>
        ))) : (
          <div className="text-center text-muted-foreground py-8">
            No budgets set.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
