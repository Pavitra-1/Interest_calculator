'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowRightLeft,
  Home,
  Info,
  MoreHorizontal,
  Search,
  Users,
  Wallet,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { people } from '@/lib/placeholder-data';

function Header() {
  return (
    <div className="flex justify-between items-center p-4 bg-background">
      <Button variant="ghost" size="icon">
        <ArrowLeft className="h-6 w-6" />
      </Button>
      <h1 className="text-xl font-semibold">Money</h1>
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

function MoneyTabs() {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div className="flex p-1 bg-muted rounded-full mx-4">
      <Button
        onClick={() => setActiveTab('upcoming')}
        className={cn(
          'flex-1 rounded-full text-sm h-8',
          activeTab === 'upcoming'
            ? 'bg-primary text-primary-foreground'
            : 'bg-transparent text-muted-foreground'
        )}
        variant="ghost"
      >
        Upcoming
      </Button>
      <Button
        onClick={() => setActiveTab('outstanding')}
        className={cn(
          'flex-1 rounded-full text-sm h-8',
          activeTab === 'outstanding'
            ? 'bg-primary text-primary-foreground'
            : 'bg-transparent text-muted-foreground'
        )}
        variant="ghost"
      >
        Outstanding
      </Button>
      <Button
        onClick={() => setActiveTab('transactions')}
        className={cn(
          'flex-1 rounded-full text-sm h-8',
          activeTab === 'transactions'
            ? 'bg-primary text-primary-foreground'
            : 'bg-transparent text-muted-foreground'
        )}
        variant="ghost"
      >
        Transactions
      </Button>
    </div>
  );
}

function TransactionList() {
    const transactions = [
        { id: '1', name: 'Shiva', due: '01.08.24 (Today)', amount: 4000, type: 'pay', avatarUrl: people[0].avatarUrl },
        { id: '2', name: 'Deeksha', due: '01.08.24 (Today)', amount: 2400, type: 'pay', avatarUrl: people[1].avatarUrl },
        { id: '3', name: 'Tanishq', due: '02.08.24 (Tomorrow)', amount: 3000, type: 'pay', avatarUrl: people[2].avatarUrl },
        { id: '4', name: 'Kavita', due: '02.08.24 (Tomorrow)', amount: 6000, type: 'pay', avatarUrl: people[3].avatarUrl },
        { id: '5', name: 'Craig', due: '02.08.24 (Tomorrow)', amount: 1200, type: 'pay', avatarUrl: people[0].avatarUrl },
        { id: '6', name: 'Jayden', due: '03.08.24', amount: 500, type: 'pay', avatarUrl: people[1].avatarUrl },
        { id: '7', name: 'Anushka', due: '03.08.24', amount: 8000, type: 'pay', avatarUrl: people[2].avatarUrl },
    ]

  return (
    <div className="p-4 space-y-3">
      <h2 className="font-semibold text-muted-foreground px-2">Accounts</h2>
      {transactions.map((transaction) => (
        <Card key={transaction.id} className="p-3 shadow-md border-0">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={transaction.avatarUrl} />
              <AvatarFallback>{transaction.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-bold">{transaction.name}</p>
              <p className="text-xs text-muted-foreground">{transaction.due}</p>
            </div>
            <div className="text-right flex items-center gap-2">
                <div>
                    <p className={`text-sm font-bold ${transaction.type === 'pay' ? 'text-red-500' : 'text-green-500'}`}>To Pay</p>
                    <p className="text-sm font-semibold">₹ {transaction.amount}</p>
                </div>
                <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-5 w-5" />
                </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function BottomNav() {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/money', icon: ArrowRightLeft, label: 'Money', active: true },
    { href: '/accounts', icon: Wallet, label: 'Accounts' },
    { href: '/reports', icon: Users, label: 'Reports' },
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

export default function MoneyPage() {
  return (
    <div className="bg-background min-h-screen pb-24 relative">
      <Header />
      <MoneyTabs />
      <TransactionList />
      <BottomNav />
    </div>
  );
}
