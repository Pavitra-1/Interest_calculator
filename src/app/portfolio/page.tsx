'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowRightLeft,
  Home,
  Info,
  Search,
  Users,
  Wallet,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { people } from '@/lib/placeholder-data';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Pie, PieChart, Cell } from 'recharts';
import * as React from 'react';

function Header() {
  return (
    <div className="flex justify-between items-center p-4 bg-background">
      <Button variant="ghost" size="icon">
        <ArrowLeft className="h-6 w-6" />
      </Button>
      <h1 className="text-xl font-semibold">Portfolio</h1>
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

function InvestorContribution() {
  const chartData = [
    { name: 'Suresh', value: 400, fill: 'hsl(var(--chart-1))' },
    { name: 'Jagrati', value: 300, fill: 'hsl(var(--chart-2))' },
    { name: 'Shiva', value: 300, fill: 'hsl(var(--chart-3))' },
    { name: 'Others', value: 200, fill: 'hsl(var(--muted))' },
  ];

  const chartConfig = {
    value: {
      label: 'Value',
    },
    suresh: {
      label: 'Suresh',
      color: 'hsl(var(--chart-1))',
    },
    jagrati: {
      label: 'Jagrati',
      color: 'hsl(var(--chart-2))',
    },
    shiva: {
      label: 'Shiva',
      color: 'hsl(var(--chart-3))',
    },
    others: {
      label: 'Others',
      color: 'hsl(var(--muted))',
    },
  };

  return (
    <Card className="shadow-md border-0">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-muted-foreground">
          Investor Contribution
        </CardTitle>
        <p className="text-2xl font-bold pt-2">₹10,00,000</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square h-[200px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                strokeWidth={5}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {chartData.map(item => (
                <div key={item.name} className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }}></span>
                    <span>{item.name}</span>
                </div>
            ))}
        </div>
        <Button variant="outline" className="w-full mt-4">
          View All
        </Button>
      </CardContent>
    </Card>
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
      <h2 className="text-base font-semibold mb-3 text-muted-foreground px-2">
        Investor Performance
      </h2>
      <Card className="p-4 space-y-4 bg-card border-0 shadow-md">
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
      </Card>
    </div>
  );
}


function BottomNav() {
  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/money', icon: ArrowRightLeft, label: 'Money' },
    { href: '/accounts', icon: Wallet, label: 'Accounts' },
    { href: '/reports', icon: Users, label: 'Reports' }, 
    { href: '/portfolio', icon: Users, label: 'Portfolio', active: true },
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

export default function PortfolioPage() {
  return (
    <div className="bg-background min-h-screen pb-24 relative">
      <Header />
      <div className="p-4 space-y-6">
        <InvestorContribution />
        <InvestorPerformance />
      </div>
      <BottomNav />
    </div>
  );
}
