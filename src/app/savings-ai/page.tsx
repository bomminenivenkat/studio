import { Header } from "@/components/layout/header";
import { SavingsAdvisor } from "@/components/savings-advisor";

export default function SavingsAiPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="Savings AI" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <SavingsAdvisor />
      </main>
    </div>
  );
}
