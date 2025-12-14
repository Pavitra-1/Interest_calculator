'use client';

import { ArrowLeft, Landmark, CreditCard, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

function Header() {
  return (
    <div className="flex items-center p-4 bg-background border-b">
      <Button variant="ghost" size="icon" asChild>
        <Link href="/my-loan">
          <ArrowLeft className="h-6 w-6" />
        </Link>
      </Button>
      <h1 className="text-xl font-semibold ml-4">Payment</h1>
    </div>
  );
}

function PaymentOptions() {
  return (
    <Card className="m-4 shadow-md border-0 bg-card">
      <CardContent className="p-0">
        <RadioGroup defaultValue="gpay">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <img src="https://picsum.photos/seed/gpay/40/40" alt="GPay" className="w-10 h-10 rounded-lg" data-ai-hint="gpay logo" />
                    <Label htmlFor="gpay" className="text-lg font-semibold">GPay</Label>
                </div>
                <RadioGroupItem value="gpay" id="gpay" />
            </div>
          </div>
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Landmark className="w-10 h-10 p-2 bg-muted rounded-lg text-muted-foreground" />
                    <Label htmlFor="netbanking" className="text-lg font-semibold">Netbanking</Label>
                </div>
                <RadioGroupItem value="netbanking" id="netbanking" />
            </div>
          </div>
          <div className="p-4">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <CreditCard className="w-10 h-10 p-2 bg-muted rounded-lg text-muted-foreground" />
                    <Label htmlFor="card" className="text-lg font-semibold">Debit/Credit card</Label>
                </div>
                <RadioGroupItem value="card" id="card" />
            </div>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}

function SavedCards() {
  return (
    <div className="m-4">
      <h2 className="text-lg font-semibold mb-2">Saved Cards</h2>
      <Card className="mb-2 shadow-sm border-0">
        <CardContent className="p-4 flex justify-between items-center">
          <div className='flex items-center gap-4'>
            <img src="https://picsum.photos/seed/visa/40/28" alt="Visa" className="w-10 h-7" data-ai-hint="visa logo" />
            <div>
              <p className="font-semibold">**** **** **** 5262</p>
              <p className="text-sm text-muted-foreground">Expires 08/26</p>
            </div>
          </div>
          <RadioGroup defaultValue="5262">
            <RadioGroupItem value="5262" id="5262" />
          </RadioGroup>
        </CardContent>
      </Card>
      <Link href="/card-attach">
        <div className="p-4 border-t flex justify-between items-center text-primary font-semibold">
          <span>Add New Card</span>
          <ChevronRight className="h-5 w-5" />
        </div>
      </Link>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <div className="p-4">
        <p className="text-lg">You are paying <span className="font-bold text-primary">₹2,000</span> to Shreya</p>
      </div>
      <PaymentOptions />
      <SavedCards />
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <Button size="lg" className="w-full">Proceed To Pay</Button>
      </div>
    </div>
  );
}
