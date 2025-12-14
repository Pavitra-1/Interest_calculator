'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { transactions } from '@/lib/placeholder-data';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const monthlyData = transactions.reduce((acc, t) => {
    const month = t.date.toLocaleString('default', { month: 'short', year: 'numeric' });
    if (!acc[month]) {
        acc[month] = { month, given: 0, taken: 0 };
    }
    if (t.type === 'given') {
        acc[month].given += t.amount;
    } else {
        acc[month].taken += t.amount;
    }
    return acc;
}, {} as Record<string, { month: string; given: number; taken: number }>);

const chartData = Object.values(monthlyData).sort((a,b) => new Date(a.month).getTime() - new Date(b.month).getTime());

const chartConfig = {
    given: {
      label: "Given",
      color: "hsl(var(--chart-1))",
    },
    taken: {
      label: "Taken",
      color: "hsl(var(--chart-2))",
    },
}

export default function OverviewChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
                <XAxis
                    dataKey="month"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip cursor={false} content={<ChartTooltipContent />} />
                <Bar dataKey="given" fill="var(--color-given)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="taken" fill="var(--color-taken)" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    </ChartContainer>
  );
}
