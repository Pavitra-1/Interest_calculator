'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowRightLeft,
  Home,
  Info,
  Plus,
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
      <h1 className="text-xl font-semibold">Accounts</h1>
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

function AccountsTabs() {
  const [activeTab, setActiveTab] = useState('investors');

  return (
    <div className="flex p-1 bg-muted rounded-full mx-4">
      <Button
        onClick={() => setActiveTab('investors')}
        className={cn(
          'flex-1 rounded-full text-sm h-8',
          activeTab === 'investors'
            ? 'bg-primary text-primary-foreground'
            : 'bg-transparent text-muted-foreground'
        )}
        variant="ghost"
      >
        Investors
      </Button>
      <Button
        onClick={() => setActiveTab('my-accounts')}
        className={cn(
          'flex-1 rounded-full text-sm h-8',
          activeTab === 'my-accounts'
            ? 'bg-primary text-primary-foreground'
            : 'bg-transparent text-muted-foreground'
        )}
        variant="ghost"
      >
        My Accounts
      </Button>
    </div>
  );
}

function AccountList() {
  const investors = [
    { id: '5', name: 'Shiva', detail: 'D/O, Street..', contact: '+91 1234567890', avatarUrl: people[0].avatarUrl },
    { id: '6', name: 'Dhruv', detail: 'S/O, Street..', contact: '+91 1234567890', avatarUrl: people[1].avatarUrl },
    { id: '7', name: 'Shreya', detail: 'W/O, Street..', contact: '+91 1234567890', avatarUrl: people[2].avatarUrl },
    { id: '8', name: 'Dolesh Sachan', detail: 'S/O, Street..', contact: '+91 1234567890', avatarUrl: people[3].avatarUrl },
    { id: '9', name: 'Kartik Khattar', detail: 'S/O, Street..', contact: '+91 1234567890', avatarUrl: people[1].avatarUrl },
    { id: '10', name: 'Surya', detail: 'S/O, Street..', contact: '+91 1234567890', avatarUrl: people[0].avatarUrl },
    { id: '11', name: 'Ritwik Sharma', detail: 'S/O, Street..', contact: '+91 1234567890', avatarUrl: people[2].avatarUrl },
  ];

  return (
    <div className="p-4 space-y-3">
      <h2 className="font-semibold text-muted-foreground px-2">Accounts</h2>
      {investors.map((investor) => (
        <Card key={investor.id} className="p-3 shadow-md border-0">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={investor.avatarUrl} />
              <AvatarFallback>{investor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-bold">{investor.name}</p>
              <p className="text-xs text-muted-foreground">{investor.detail}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{investor.contact}</p>
              <p className="text-xs text-primary">More</p>
            </div>
          </div>
        </Card>
      ))}
      <Button variant="ghost" className="w-full justify-start text-primary font-semibold">
        <Plus className="mr-2 h-4 w-4" />
        New Investor
      </Button>
    </div>
  );
}

function BottomNav() {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/money', icon: ArrowRightLeft, label: 'Money' },
    { href: '/accounts', icon: Wallet, label: 'Accounts', active: true },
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

export default function AccountsPage() {
  return (
    <div className="bg-background min-h-screen pb-24 relative">
      <Header />
      <AccountsTabs />
      <AccountList />
      <Button className="absolute bottom-24 right-6 rounded-full h-16 w-16 shadow-lg bg-primary hover:bg-primary/90">
        <Plus className="h-8 w-8" />
      </Button>
      <BottomNav />
    </div>
  );
}
