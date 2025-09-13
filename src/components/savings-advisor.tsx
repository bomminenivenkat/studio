"use client";

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, LoaderCircle } from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import { getSavingsTipsAction } from '@/lib/actions';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function SavingsAdvisor() {
  const { transactions } = useAppContext();
  const [isPending, startTransition] = useTransition();
  const [tips, setTips] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateTips = () => {
    startTransition(async () => {
      setError(null);
      setTips(null);
      const result = await getSavingsTipsAction(transactions);
      if (result.error) {
        setError(result.error);
      } else {
        setTips(result.savingsTips ?? null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Savings Advisor</CardTitle>
          <CardDescription>
            Get personalized tips to improve your spending habits and save more money.
            Our AI will analyze your expense data to provide actionable insights.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerateTips} disabled={isPending}>
            {isPending ? (
              <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Lightbulb className="mr-2 h-4 w-4" />
                Analyze My Spending
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isPending && (
        <div className="flex items-center justify-center rounded-lg border p-8">
            <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {tips && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="text-yellow-400" />
              Your Personalized Savings Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
              {tips}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
