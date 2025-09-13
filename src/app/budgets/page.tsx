"use client";

import { useState } from 'react';
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/context/app-context";
import { spendingCategories } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function BudgetsPage() {
  const { budgets, updateBudget } = useAppContext();
  const { toast } = useToast();
  
  // Create a local state to manage form inputs
  const [localBudgets, setLocalBudgets] = useState(() => {
    const budgetMap: Record<string, number> = {};
    // Initialize with expense categories only
    spendingCategories.filter(c => c.name !== 'Income').forEach(cat => {
      const existingBudget = budgets.find(b => b.category === cat.name);
      budgetMap[cat.name] = existingBudget ? existingBudget.amount : 0;
    });
    return budgetMap;
  });

  const handleInputChange = (category: string, value: string) => {
    const amount = Number(value);
    if (!isNaN(amount)) {
      setLocalBudgets(prev => ({ ...prev, [category]: amount }));
    }
  };

  const handleSaveChanges = () => {
    Object.entries(localBudgets).forEach(([category, amount]) => {
      updateBudget({ category, amount });
    });
    toast({
      title: "Budgets Updated",
      description: "Your new budget goals have been saved.",
    });
  };

  const expenseCategories = spendingCategories.filter(c => c.name !== 'Income');

  return (
    <div className="flex flex-col h-full">
      <Header title="Budgets" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Set Your Budgets</CardTitle>
            <CardDescription>
              Define your monthly spending goals for each category to stay on track.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {expenseCategories.map(category => {
                const CategoryIcon = category.icon;
                return (
                  <div key={category.name} className="space-y-2">
                    <Label htmlFor={`budget-${category.name}`} className="flex items-center gap-2">
                      <CategoryIcon className="w-4 h-4" />
                      {category.name}
                    </Label>
                    <div className="flex items-center">
                      <span className="p-2.5 bg-muted rounded-l-md border border-r-0 text-sm">$</span>
                      <Input
                        id={`budget-${category.name}`}
                        type="number"
                        placeholder="0.00"
                        value={localBudgets[category.name]}
                        onChange={(e) => handleInputChange(category.name, e.target.value)}
                        className="rounded-l-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end">
              <Button onClick={handleSaveChanges}>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
