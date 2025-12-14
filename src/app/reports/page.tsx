'use client';

import {
  ArrowLeft,
  ArrowRightLeft,
  Home,
  Info,
  Search,
  Users,
  Wallet,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AppShell } from '@/components/AppShell';
import { DataTable } from '@/components/transactions/DataTable';
import { columns } from '@/components/transactions/columns';
import { transactions } from '@/lib/placeholder-data';
import { AddTransactionSheet } from '@/components/transactions/AddTransactionSheet';

function Header() {
  return (
    <div className="flex justify-between items-center p-4 bg-background">
      <Button variant="ghost" size="icon">
        <ArrowLeft className="h-6 w-6" />
      </Button>
      <h1 className="text-xl font-semibold">Reports</h1>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Search className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon">
          <Info className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}

function BottomNav() {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/money', icon: ArrowRightLeft, label: 'Money' },
    { href: '/accounts', icon: Wallet, label: 'Accounts' },
    { href: '/reports', icon: Users, label: 'Reports', active: true },
    { href: '/portfolio', icon: Users, label: 'Portfolio' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t">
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

export default function ReportsPage() {
  return (
    <div className="bg-background min-h-screen pb-24 relative">
        <div className="md:hidden">
            <Header />
             <div className="p-4">
                <DataTable columns={columns} data={transactions} />
            </div>
            <BottomNav />
        </div>
        <div className="hidden md:block">
            <AppShell>
                 <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
                        <p className="text-muted-foreground">
                            Here's a summary of your financial activities.
                        </p>
                    </div>
                    <AddTransactionSheet />
                </div>
                 <div className="mt-8">
                    <DataTable columns={columns} data={transactions} />
                </div>
            </AppShell>
      </div>
    </div>
  );
}
