"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CalendarIcon, PlusCircle, Upload } from "lucide-react"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import * as React from "react"
import { Textarea } from "../ui/textarea"

export function AddTransactionSheet() {
    const [date, setDate] = React.useState<Date>()

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Transaction
                </Button>
            </SheetTrigger>
            <SheetContent className="sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle className="text-2xl">New Transaction</SheetTitle>
                    <SheetDescription>
                        Fill in the details below to add a new transaction.
                    </SheetDescription>
                </SheetHeader>
                <div className="grid gap-6 py-6">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right text-lg">
                            Name
                        </Label>
                        <Input id="name" placeholder="Person's name" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right text-lg">Type</Label>
                         <RadioGroup defaultValue="given" className="col-span-3 flex gap-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="given" id="given" />
                                <Label htmlFor="given" className="text-base">Given</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="taken" id="taken" />
                                <Label htmlFor="taken" className="text-base">Taken</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="amount" className="text-right text-lg">
                            Amount
                        </Label>
                        <Input id="amount" type="number" placeholder="$0.00" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="interest" className="text-right text-lg">
                            Interest
                        </Label>
                        <Input id="interest" type="number" placeholder="%" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                         <Label className="text-right text-lg">Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "col-span-3 justify-start text-left font-normal",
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
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="payment-mode" className="text-right text-lg">
                            Payment
                        </Label>
                         <Select>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select a mode" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="cash">Cash</SelectItem>
                                <SelectItem value="bank">Bank Transfer</SelectItem>
                                <SelectItem value="upi">UPI</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="screenshot" className="text-right text-lg">
                            Receipt
                        </Label>
                        <Button variant="outline" asChild className="col-span-3 cursor-pointer">
                            <label htmlFor="screenshot-file">
                                <Upload className="mr-2 h-4 w-4" />
                                Upload Screenshot
                                <input type="file" id="screenshot-file" className="sr-only" />
                            </label>
                        </Button>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="notes" className="text-right text-lg">
                            Notes
                        </Label>
                        <Textarea id="notes" placeholder="Optional notes about the transaction" className="col-span-3" />
                    </div>
                </div>
                <SheetFooter>
                    <SheetClose asChild>
                        <Button type="submit">Save Transaction</Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
