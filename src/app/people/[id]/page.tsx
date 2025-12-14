import { AppShell } from "@/components/AppShell";
import { people, transactions } from "@/lib/placeholder-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable } from "@/components/transactions/DataTable";
import { columns } from "@/components/transactions/columns";
import { ArrowDownLeft, ArrowUpRight, Mail, Phone, Scale } from "lucide-react";

export default function PersonDetailPage({ params }: { params: { id: string } }) {
    const person = people.find(p => p.id === params.id);

    if (!person) {
        notFound();
    }

    const personTransactions = transactions.filter(t => t.personId === person.id);
    
    const totalGiven = personTransactions
        .filter(t => t.type === 'given')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalTaken = personTransactions
        .filter(t => t.type === 'taken')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const netBalance = totalGiven - totalTaken;

    return (
        <AppShell>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                     <Avatar className="w-24 h-24 border-4 border-primary/50">
                        <AvatarImage src={person.avatarUrl} alt={person.name} />
                        <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold tracking-tight">{person.name}</h1>
                        <div className="text-muted-foreground mt-2 space-y-1">
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <span>{person.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <span>{person.contact}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Given</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">${totalGiven.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Taken</CardTitle>
                        <ArrowDownLeft className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">${totalTaken.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
                        <Scale className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                        <div className={`text-2xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ${Math.abs(netBalance).toLocaleString()}
                        </div>
                        </CardContent>
                    </Card>
                </div>

                <div>
                    <h2 className="text-2xl font-bold tracking-tight mb-4">Transaction History</h2>
                    <DataTable columns={columns} data={personTransactions} />
                </div>
            </div>
        </AppShell>
    );
}
