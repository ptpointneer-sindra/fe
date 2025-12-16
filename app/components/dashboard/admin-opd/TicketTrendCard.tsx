"use client"

import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis, Legend } from "recharts"

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "~/components/ui/card"
import type { ChartConfig } from "~/components/ui/chart"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "~/components/ui/chart"

export const description = "A multiple line chart"

const chartData = [
    { month: "January", created: 90, resolved: 80 },
    { month: "February", created: 110, resolved: 100 },
    { month: "March", created: 130, resolved: 111 },
    { month: "April", created: 140, resolved: 135 },
    { month: "May", created: 124, resolved: 121 },
    { month: "June", created: 160, resolved: 150 },
]

const chartConfig = {
    created: {
        label: "Created",
        color: "#3B82F6",
    },
    resolved: {
        label: "Resolved",
        color: "#10B981",
    },
} satisfies ChartConfig

const TicketTrendCard = () => {
    return (
        <Card className="font-[Instrument_Sans]">
            <CardHeader>
                <CardTitle className="font-medium text-lg text-[#111827]">
                    Ticket Trends
                </CardTitle>
            </CardHeader>

            <CardContent>
                <ChartContainer config={chartConfig}>
                    <LineChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 20,
                            right: 20,
                            bottom: 20,
                        }}
                    >
                        <CartesianGrid vertical={false} />

                        {/* Y-Axis label */}
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickMargin={6}
                            label={{
                                value: "Tickets",
                                angle: -90,
                                position: "insideLeft",
                                offset: 10,
                                style: { fill: "#6B7280", fontSize: 12 }
                            }}
                        />

                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />

                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

                        {/* Legend */}
                        <Legend
                            verticalAlign="bottom"
                            height={24}
                            formatter={(value) =>
                                // @ts-ignore
                                chartConfig[value]?.label ?? value
                            }
                        />

                        <Line
                            dataKey="created"
                            name="Created"
                            type="linear"
                            stroke="var(--color-created)"
                            strokeWidth={2}
                            dot={true}
                        />
                        <Line
                            dataKey="resolved"
                            name="Resolved"
                            type="linear"
                            stroke="var(--color-resolved)"
                            strokeWidth={2}
                            dot={true}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

export default TicketTrendCard
