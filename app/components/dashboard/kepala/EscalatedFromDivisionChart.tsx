import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts"

const data = [
    { week: "Week 1", tickets: 45 },
    { week: "Week 2", tickets: 52 },
    { week: "Week 3", tickets: 38 },
    { week: "Week 4", tickets: 61 },
    { week: "Week 5", tickets: 47 },
    { week: "Week 6", tickets: 55 },
]

const EscalatedFromDivisionChart = () => {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="text-[#1F2937] font-semibold">
                    Escalated from Division
                </CardTitle>
            </CardHeader>

            <CardContent className="pt-2">
                <div className="h-[260px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="tickets"
                                stroke="#0ea5e9"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}

export default EscalatedFromDivisionChart
