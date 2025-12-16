"use client"

import { TrendingUp } from "lucide-react"
import { Link } from "react-router"
import { Pie, PieChart } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "~/components/ui/card"
import type { ChartConfig } from "~/components/ui/chart"
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "~/components/ui/chart"

export const description = "A pie chart with a label"

const chartData = [
    { browser: "resolved", visitors: 900, fill: "#10B981" },
    { browser: "in_progress", visitors: 30, fill: "#3B82F6" },
    { browser: "pending", visitors: 60, fill: "#F59E0B" },
    { browser: "overdue", visitors: 4, fill: "#EF4444" }
]

const chartConfig = {
    resolved: {
        label: "Resolved",
        color: '#10B981'
    },
    in_progress: {
        label: "In Progress",
        color: "#3B82F6",
    },
    pending: {
        label: "Pending",
        color: "#F59E0B",
    },
    overdue: {
        label: "Overdue",
        color: "#EF4444",
    },
    other: {
        label: "Other",
        color: "var(--chart-5)",
    },
} satisfies ChartConfig

export function ChartPieLabel() {
    return (
      <Card className="flex flex-col font-[Instrument_Sans]">
        <CardHeader className="items-center pb-0 flex justify-between">
          <CardTitle className="text-lg text-[#111827] font-medium">
            Status Distribution
          </CardTitle>
          <Link
            to="/dashboard/admin-kota/ticket-management"
            className="text-sm text-blue-600 font-medium"
          >
            View Details
          </Link>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <ChartContainer
            config={chartConfig}
            className="[&_.recharts-pie-label-text]:fill-foreground mx-auto h-full pb-0"
          >
            <PieChart className="w-full h-full">
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={chartData}
                dataKey="visitors"
                label
                nameKey="browser"
              />
              <ChartLegend
                content={<ChartLegendContent nameKey="browser" />}
                className="-translate-y-2 flex flex-row gap-4 justify-center"
              />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    );
}
