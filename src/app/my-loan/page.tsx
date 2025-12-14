'use client';

import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

function Header() {
  return (
    <div className="flex items-center p-4 bg-background border-b">
      <Button variant="ghost" size="icon" asChild>
        <Link href="/dashboard">
          <ArrowLeft className="h-6 w-6" />
        </Link>
      </Button>
      <h1 className="text-xl font-semibold ml-4">My Loan</h1>
    </div>
  );
}

function LoanDetails() {
  return (
    <Card className="m-4 shadow-md border-0 bg-card">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Amount</p>
            <p className="text-2xl font-bold">₹10,000</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Due Date</p>
            <p className="text-lg font-semibold">12.08.2024</p>
          </div>
        </div>
        <div className="border-t pt-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Interest</span>
            <span>2.0%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Processing fee</span>
            <span>₹100</span>
          </div>
          <div className="flex justify-between font-bold mt-2">
            <span>Total Payable</span>
            <span>₹10,300</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PaymentHistory() {
  const payments = [
    { id: 1, date: '12.07.2024', amount: '₹2,000' },
    { id: 2, date: '12.06.2024', amount: '₹2,000' },
  ];
  return (
    <div className="m-4">
      <h2 className="text-lg font-semibold mb-2">Payment History</h2>
      {payments.map((payment) => (
        <Card key={payment.id} className="mb-2 shadow-sm border-0">
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">Paid on {payment.date}</p>
              <p className="text-sm text-muted-foreground">using card 5262</p>
            </div>
            <p className="font-bold">{payment.amount}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function MyLoanPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <LoanDetails />
      <PaymentHistory />
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <Button size="lg" className="w-full" asChild>
          <Link href="/payment">Pay Now</Link>
        </Button>
      </div>
    </div>
  );
}
