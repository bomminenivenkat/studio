"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { PieChart, Pie, Cell } from 'recharts';
import { useAppContext } from '@/context/app-context';
import type { ChartConfig } from '@/components/ui/chart';

export function SpendingChart() {
  const { transactions } = useAppContext();

  const { chartData, chartConfig } = useMemo(() => {
    const expenseData = transactions.filter(t => t.type === 'expense');
    const spendingByCategory: { [key: string]: number } = {};

    for (const transaction of expenseData) {
      if (spendingByCategory[transaction.category]) {
        spendingByCategory[transaction.category] += transaction.amount;
      } else {
        spendingByCategory[transaction.category] = transaction.amount;
      }
    }

    const data = Object.entries(spendingByCategory).map(([category, amount]) => ({
      category,
      amount,
      fill: `var(--color-${category.toLowerCase().replace(' ', '')})`,
    }));

    const config: ChartConfig = {};
    data.forEach((item, index) => {
      config[item.category.toLowerCase().replace(' ', '')] = {
        label: item.category,
        color: `hsl(var(--chart-${(index % 5) + 1}))`,
      };
    });

    return { chartData: data, chartConfig: config };
  }, [transactions]);
  

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-[350px]">
          <p className="text-muted-foreground">No expense data to display.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[350px]">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="category" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
