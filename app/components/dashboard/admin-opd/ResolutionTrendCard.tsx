"use client";

import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis, Legend } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import type { ChartConfig } from "~/components/ui/chart";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "~/components/ui/chart";
import { useGrafikSlaResolution } from "~/hooks/api/grafik/useGrafikSlaResolution";

export const description = "A multiple line chart";

const chartData = [
  { month: "January", on_time: 30, breached: 2 },
  { month: "February", on_time: 25, breached: 1 },
  { month: "March", on_time: 41, breached: 4 },
  { month: "April", on_time: 43, breached: 6 },
  { month: "May", on_time: 39, breached: 5 },
  { month: "June", on_time: 42, breached: 5 },
];

const chartConfig = {
  on_time: {
    label: "On Time",
    color: "#10B981",
  },
  breached: {
    label: "Breached",
    color: "#EF4444",
  },
} satisfies ChartConfig;

const ResolutionTrendCard = () => {
  const resolution = useGrafikSlaResolution();
  const chartData =
    resolution?.data?.data?.map((item: any) => ({
      month: item.month,
      on_time: item.onTime,
      breached: item.breached,
    })) || [];

  return (
    <Card className="font-[Instrument_Sans]">
      <CardHeader>
        <CardTitle className="font-medium text-lg text-[#111827]">
          Resolution Trend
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
                value: "Tickets Resolved",
                angle: -90,
                position: "insideLeft",
                offset: 10,
                style: { fill: "#6B7280", fontSize: 12 },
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

            <Legend
              verticalAlign="bottom"
              height={24}
              formatter={(value) =>
                // @ts-ignore
                chartConfig[value]?.label ?? value
              }
            />

            <Line
              dataKey="on_time"
              name="on_time"
              type="linear"
              stroke="var(--color-on_time)"
              strokeWidth={2}
              dot={true}
            />
            <Line
              dataKey="breached"
              name="breached"
              type="linear"
              stroke="var(--color-breached)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};


export default ResolutionTrendCard;
