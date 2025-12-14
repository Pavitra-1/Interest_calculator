
'use client';

import {
  ArrowLeft,
  CalendarIcon,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import * as React from 'react';
import { format } from 'date-fns';


function Header() {
  return (
    <div className="flex items-center p-4 bg-background border-b">
      <Button variant="ghost" size="icon" asChild>
        <Link href="/dashboard">
          <ArrowLeft className="h-6 w-6" />
        </Link>
      </Button>
      <h1 className="text-xl font-semibold ml-4">Lend to Customer</h1>
    </div>
  );
}

function CustomerDetails() {
    return (
        <div className="p-4">
            <Label>Customer Details</Label>
            <Card className="p-3 shadow-md border-0 mt-2">
                <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src="https://images.unsplash.com/photo-1546961329-78bef0414d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2NTY2NjY2Nnww&ixlib=rb-4.1.0&q=80&w=1080" />
                        <AvatarFallback>S</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p className="font-bold">Shiva</p>
                        <p className="text-xs text-muted-foreground">+91 1234567890</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                </div>
            </Card>
        </div>
    );
}

function LoanForm() {
  const [date, setDate] = React.useState<Date>();

  return (
    <div className="p-4 space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="lending-date">Lending Date</Label>
        <Popover>
            <PopoverTrigger asChild>
                <Button
                variant={"outline"}
                className={cn(
                    "w-full justify-start text-left font-normal bg-card border-0",
                    !date && "text-muted-foreground"
                )}
                >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                />
            </PopoverContent>
        </Popover>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="loan-for">Loan For</Label>
        <Select>
          <SelectTrigger className="w-full bg-card border-0">
            <SelectValue placeholder="Personal Loan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="personal">Personal Loan</SelectItem>
            <SelectItem value="business">Business Loan</SelectItem>
          </SelectContent>
        </Select>
      </div>
       <div className="grid gap-2">
        <Label htmlFor="amount">Amount</Label>
        <Input id="amount" placeholder="2,00,000" className="bg-card border-0"/>
      </div>
       <div className="grid gap-2">
        <Label htmlFor="interest-type">Interest Type</Label>
        <Select>
          <SelectTrigger className="w-full bg-card border-0">
            <SelectValue placeholder="Simple Interest" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="simple">Simple Interest</SelectItem>
            <SelectItem value="compound">Compound Interest</SelectItem>
          </SelectContent>
        </Select>
      </div>
       <div className="grid gap-2">
        <Label htmlFor="interest-rate">Interest Rate</Label>
        <div className="relative">
            <Input id="interest-rate" placeholder="2" className="bg-card border-0"/>
             <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">% (monthly)</span>
        </div>
      </div>
       <div className="grid gap-2">
        <Label htmlFor="payment-frequency">Payment Frequency</Label>
        <Select>
          <SelectTrigger className="w-full bg-card border-0">
            <SelectValue placeholder="Monthly" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
             <SelectItem value="annually">Annually</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export default function LendToCustomerPage() {
  return (
    <div className="bg-background min-h-screen pb-24">
      <Header />
      <CustomerDetails />
      <LoanForm />
       <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <Button size="lg" className="w-full">
          Lend
        </Button>
      </div>
    </div>
  );
}
