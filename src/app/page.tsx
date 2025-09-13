"use client";

import { Header } from "@/components/layout/header";
import { KeyMetrics } from "@/components/dashboard/key-metrics";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { BudgetProgress } from "@/components/dashboard/budget-progress";

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="Dashboard" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="space-y-6">
          <KeyMetrics />
          <div className="grid gap-6 lg:grid-cols-2">
            <SpendingChart />
            <BudgetProgress />
          </div>
          <RecentTransactions />
        </div>
      </main>
    </div>
  );
}
