'use client';

import {
  ArrowRightLeft,
  CirclePlus,
  Home,
  Users,
  Wallet,
  Calculator,
  Bell,
  Search,
  Filter,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { people } from '@/lib/placeholder-data';
import { AppShell } from '@/components/AppShell';

function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="h-11 w-11 cursor-pointer">
              <AvatarImage
                src="https://images.unsplash.com/photo-1546961329-78bef0414d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2NTY2NjY2Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Monica"
              />
              <AvatarFallback>M</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div>
          <h1 className="text-xl font-bold">Hello Monica!</h1>
          <p className="text-sm text-muted-foreground">Welcome back</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Calculator className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}

function RedeemCard() {
    return (
        <Card className="bg-card shadow-lg">
            <CardContent className='p-6'>
                <p className="text-sm text-muted-foreground">Ready to redeem</p>
                <div className="flex items-center justify-between mt-1">
                    <div>
                        <p className="text-3xl font-bold text-primary">₹45,987.15</p>
                    </div>
                    <Button size="lg" className='bg-primary/20 text-primary hover:bg-primary/30'>Redeem Now</Button>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                    <p className="text-muted-foreground">
                        Total redeem:{' '}
                        <span className="font-bold text-foreground">₹30,000</span>
                    </p>
                    <Link href="#" className="font-semibold text-primary">
                        View history
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}

function PaymentsDue() {
  const payments = [
    { name: 'Shiva', amount: 4000, due: 'Today', avatar: people[0].avatarUrl, color: 'text-red-500' },
    { name: 'Deeksha', amount: 2400, due: 'Today', avatar: people[1].avatarUrl, color: 'text-red-500' },
    { name: 'Tanishq', amount: 3000, due: 'Tomorrow', avatar: people[2].avatarUrl, color: 'text-yellow-500' },
    { name: 'Kavita', amount: 6000, due: 'Tomorrow', avatar: people[3].avatarUrl, color: 'text-yellow-500' },
  ];
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-muted-foreground">Collections Due</h2>
      <div className="grid grid-cols-4 gap-4">
        {payments.map((payment, index) => (
          <Card key={index} className="flex flex-col items-center p-3 text-center shadow-md border-0">
            <p className="font-bold">₹{payment.amount.toLocaleString()}</p>
            <p className={`text-xs font-semibold ${payment.color}`}>{payment.due}</p>
            <Avatar className="mt-2 h-10 w-10">
              <AvatarImage src={payment.avatar} alt={payment.name} />
              <AvatarFallback>{payment.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Card>
        ))}
      </div>
    </div>
  );
}

function InvestorPerformance() {
  const investors = [
    {
      name: 'Suresh Prabha',
      date: '03.07.2024',
      amount: '200K',
      performance: '1.5% (2K)',
      avatarUrl: people[0].avatarUrl,
    },
    {
      name: 'Jagrati Thakur',
      date: '03.07.2024',
      amount: '100K',
      performance: '3.9% (5K)',
      avatarUrl: people[2].avatarUrl,
    },
    {
      name: 'Shiva',
      date: '03.07.2024',
      amount: '100K',
      performance: '2.0% (4K)',
      avatarUrl: people[1].avatarUrl,
    },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-muted-foreground">Customer Performance</h2>
      <Card className="shadow-md border-0">
          <CardContent className="p-4 space-y-4">
              {investors.map((investor, index) => (
                  <div key={index} className="flex items-center">
                      <Avatar className="h-10 w-10">
                          <AvatarImage src={investor.avatarUrl} alt={investor.name} />
                          <AvatarFallback>{investor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="ml-3 flex-1">
                          <p className="font-semibold">{investor.name}</p>
                          <p className="text-xs text-muted-foreground">{investor.date}</p>
                      </div>
                      <div className="text-right">
                          <p className="font-bold">₹{investor.amount}</p>
                          <p className="text-xs text-green-600 font-semibold">
                              {investor.performance}
                          </p>
                      </div>
                  </div>
              ))}
               <Button variant="ghost" className="w-full text-primary">
                  View All
              </Button>
          </CardContent>
      </Card>
    </div>
  );
}


function BottomNav() {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home', active: true },
    { href: '/money', icon: ArrowRightLeft, label: 'Money' },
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

export default function DashboardPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="p-4 md:hidden">
        <div className="flex flex-col gap-6 pb-24">
            <Header />
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search name, keyword..." className="pl-10 bg-card border-0" />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                    <Filter className="h-5 w-5"/>
                </Button>
            </div>
            <RedeemCard />
            <PaymentsDue />
            <Button size="lg" className="w-full" asChild>
                <Link href="/transactions/lend">
                    <CirclePlus className="mr-2 h-5 w-5"/>
                    Add Transactions
                </Link>
            </Button>
            <InvestorPerformance />
        </div>
      </div>
      <div className="hidden md:block">
        <AppShell>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
                Please view on a mobile device for the intended experience.
            </p>
        </AppShell>
      </div>
      <BottomNav />
    </div>
  );
}
