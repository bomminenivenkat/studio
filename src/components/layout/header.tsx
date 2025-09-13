"use client";

import { Button } from "@/components/ui/button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { PlusCircle } from "lucide-react";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";

export function Header({ title }: { title: string }) {
  const { isMobile } = useSidebar();
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6 sticky top-0 z-10 bg-opacity-75 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        {isMobile && <SidebarTrigger />}
        <h1 className="text-2xl font-bold font-headline text-foreground">
          {title}
        </h1>
      </div>
      <AddTransactionDialog>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Transaction
        </Button>
      </AddTransactionDialog>
    </header>
  );
}
