'use client';

import { ArrowLeft, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import Link from 'next/link';

function Header() {
  return (
    <div className="flex items-center p-4 bg-background border-b">
      <Button variant="ghost" size="icon" asChild>
        <Link href="/payment">
          <ArrowLeft className="h-6 w-6" />
        </Link>
      </Button>
      <h1 className="text-xl font-semibold ml-4">Card Attach</h1>
    </div>
  );
}

function CardForm() {
  return (
    <div className="p-4 space-y-6">
      <div className="grid gap-2">
        <Label htmlFor="card-number">Card Number</Label>
        <div className="relative">
          <Input id="card-number" placeholder="0000 0000 0000 0000" />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
            <Camera className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="card-holder">Card Holder Name</Label>
        <Input id="card-holder" placeholder="Enter name" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="expiry">Expiry</Label>
          <Input id="expiry" placeholder="MM/YY" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="cvv">CVV</Label>
          <Input id="cvv" placeholder="Enter CVV" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="save-card" className="font-normal">Save this card for future</Label>
        <Switch id="save-card" defaultChecked />
      </div>
    </div>
  );
}

export default function CardAttachPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <CardForm />
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
        <Button size="lg" className="w-full">
          Add Card
        </Button>
      </div>
    </div>
  );
}
