import { Link } from "react-router";
import { Pie, PieChart } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import type { ChartConfig } from "~/components/ui/chart";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "~/components/ui/chart";
import { useGrafikSlaCompliance } from "~/hooks/api/grafik/useGrafikSlaCompliance";

export const description = "A pie chart with a label";

const chartData = [
  { browser: "within", visitors: 87.5, fill: "#10B981" },
  { browser: "near", visitors: 7.8, fill: "#F59E0B" },
  { browser: "breached", visitors: 4.7, fill: "#EF4444" },
];

const chartConfig = {
  within: {
    label: "Within SLA",
    color: "#10B981",
  },
  near: {
    label: "Near Breach",
    color: "#F59E0B",
  },
  breached: {
    label: "Breached",
    color: "#EF4444",
  },
} satisfies ChartConfig;

export function SLAComplianceChart() {
  const compliance = useGrafikSlaCompliance();

  const chartData = compliance?.data
    ? [
        {
          browser: "within",
          visitors: compliance.data.data.withinSla,
          fill: "#10B981",
        },
        {
          browser: "near",
          visitors: compliance.data.data.nearBreach,
          fill: "#F59E0B",
        },
        {
          browser: "breached",
          visitors: compliance.data.data.breached,
          fill: "#EF4444",
        },
      ]
    : [];

  return (
    <Card className="flex flex-col font-[Instrument_Sans]">
      <CardHeader className="items-center pb-0 flex justify-between">
        <CardTitle className="text-lg text-[#111827] font-medium">
          SLA Compliance Overview
        </CardTitle>
        <Link
          to="/dashboard/admin-kota/sla-monitoring"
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
            <Pie data={chartData} dataKey="visitors" label nameKey="browser" />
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
