'use client';
import { AppShell } from "@/components/AppShell";
import { transactions } from "@/lib/placeholder-data";
import { DataTable } from "@/components/transactions/DataTable";
import { columns } from "@/components/transactions/columns";
import { AddTransactionSheet } from "@/components/transactions/AddTransactionSheet";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ArrowRightLeft,
  Home,
  Wallet,
  Users,
} from "lucide-react";


function BottomNav() {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/money', icon: ArrowRightLeft, label: 'Money', active: true },
    { href: '/accounts', icon: Wallet, label: 'Accounts' },
    { href: '/reports', icon: Users, label: 'Reports' },
    { href: '/portfolio', icon: Users, label: 'Portfolio' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t md:hidden">
      <div className="flex justify-around items-center p-2">
        {navItems.map((item) => (
          <Link
            href={item.href}
            key={item.label}
            className={cn(
              'flex flex-col items-center justify-center gap-1 p-2 transition-colors duration-200',
              item.active ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function TransactionsPage() {
    return (
        <AppShell>
            <div className="flex flex-col gap-8 pb-24 md:pb-0">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
                        <p className="text-muted-foreground">
                            Manage all your financial transactions here.
                        </p>
                    </div>
                    <AddTransactionSheet />
                </div>
                 <DataTable columns={columns} data={transactions} />
            </div>
            <div className="md:hidden">
              <BottomNav />
            </div>
        </AppShell>
    );
}
