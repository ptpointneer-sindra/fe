import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useGrafikSlaMonitor } from "~/hooks/api/grafik/useGrafikSlaMonitor";

const SlaMonitoringChart = () => {
  const monitor = useGrafikSlaMonitor();

  const chartData =
    monitor?.data?.data?.map((item: any) => ({
      day: item.day,
      onTime: item.onTime, 
      breached: item.breached, 
    })) || []; 

  return (
    <Card className="w-full font-[Inter]">
      <CardHeader>
        <CardTitle className="text-[#1F2937] font-semibold font-[Instrument_Sans]">
          SLA Monitoring
        </CardTitle>
        <p className="text-sm text-[#4B5563] mt-1">SLA Performance This Week</p>
      </CardHeader>

      <CardContent className="pt-1 w-full h-full">
        <div className="w-full h-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="onTime" name="On Time" fill="#10b981" />
              <Bar dataKey="breached" name="Breached" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default SlaMonitoringChart;
