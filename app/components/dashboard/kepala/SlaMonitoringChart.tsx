import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts"

const data = [
    { day: "Mon", onTime: 14, breached: 2 },
    { day: "Tue", onTime: 16, breached: 1 },
    { day: "Wed", onTime: 18, breached: 0 },
    { day: "Thu", onTime: 15, breached: 2 },
    { day: "Fri", onTime: 17, breached: 1 },
    { day: "Sat", onTime: 9, breached: 0 },
    { day: "Sun", onTime: 7, breached: 1 },
]

const SlaMonitoringChart = () => {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="text-[#1F2937] font-semibold">
                    SLA Monitoring
                </CardTitle>
                <p className="text-sm text-[#4B5563] mt-1">
                    SLA Performance This Week
                </p>
            </CardHeader>

            <CardContent className="pt-1">
                <div className="h-[260px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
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

                {/* Summary */}
                <div className="grid grid-cols-3 text-center mt-4">
                    <div>
                        <p className="text-green-600 text-xl font-bold">94%</p>
                        <p className="text-xs text-gray-500">SLA Compliance</p>
                    </div>
                    <div>
                        <p className="text-blue-600 text-xl font-bold">2h 45m</p>
                        <p className="text-xs text-gray-500">Avg Resolution Time</p>
                    </div>
                    <div>
                        <p className="text-red-600 text-xl font-bold">3</p>
                        <p className="text-xs text-gray-500">Tickets Breached</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default SlaMonitoringChart
