"use server";

import { generateSavingsTips } from '@/ai/flows/personalized-savings-tips';
import type { Transaction } from '@/lib/types';

export async function getSavingsTipsAction(transactions: Transaction[]) {
  try {
    const spendingData = transactions
      .filter(t => t.type === 'expense')
      .map(t => `Category: ${t.category}, Amount: $${t.amount.toFixed(2)}, Date: ${t.date}, Description: ${t.description}`)
      .join('\n');

    if (!spendingData) {
      return { savingsTips: "No spending data available to analyze. Please add some expense transactions first." };
    }

    const result = await generateSavingsTips({ spendingData });
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'An error occurred while generating savings tips. Please try again.' };
  }
}
