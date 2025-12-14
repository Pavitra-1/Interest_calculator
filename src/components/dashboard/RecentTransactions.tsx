import { transactions, people } from "@/lib/placeholder-data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card"
import { Button } from "../ui/button"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function RecentTransactions() {
    const recentTransactions = [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5)

    const getPersonAvatar = (personId: string) => {
        return people.find(p => p.id === personId)?.avatarUrl || ''
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>
                        An overview of your latest transactions.
                    </CardDescription>
                </div>
                <Button asChild size="sm" className="ml-auto gap-1">
                    <Link href="/transactions">
                        View All
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent className="grid gap-6">
                {recentTransactions.map(transaction => (
                    <div key={transaction.id} className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src={getPersonAvatar(transaction.personId)} alt="Avatar" />
                            <AvatarFallback>{transaction.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">{transaction.name}</p>
                            <p className="text-sm text-muted-foreground">{transaction.paymentMode}</p>
                        </div>
                        <div className={`ml-auto font-medium ${transaction.type === 'given' ? 'text-red-500' : 'text-green-500'}`}>
                            {transaction.type === 'given' ? '-' : '+'}${transaction.amount.toLocaleString()}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
