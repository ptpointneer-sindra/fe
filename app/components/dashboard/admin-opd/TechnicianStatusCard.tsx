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
import { Badge } from "~/components/ui/badge"

const data = [
    { day: "Mon", onTime: 90, breached: 10 },
    { day: "Tue", onTime: 80, breached: 20 },
    { day: "Wed", onTime: 100, breached: 0 },
    { day: "Thu", onTime: 98, breached: 2 },
    { day: "Fri", onTime: 99, breached: 1 },
    { day: "Sat", onTime: 100, breached: 0 },
    { day: "Sun", onTime: 99, breached: 1 },
]

const TechnicianStatusCard = () => {
    return (
        <Card className="w-full font-[Inter]">
            <CardHeader>
                <CardTitle className="text-[#111827] font-semibold font-[Instrument_Sans]">
                    Technicians Status
                </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col pt-1 w-full h-full gap-4 font-[Instrument_Sans]">
                <div className="flex flex-row items-center p-4 w-full bg-[#F9FAFB] rounded-xl gap-4">
                    <img src="" alt="" className="h-12 w-12 rounded-full" />
                    <div className="flex flex-col flex-1 justify-center items-start">
                        <h3 className="text-[#111827] ">Mike Johnson</h3>
                        <span className="text-[#4B5563]">Senior Technician</span>
                    </div>
                    <div className="flex flex-col justify-center items-end">
                        <Badge className="rounded-full" variant="green">Available</Badge>
                        <span className="text-[#4B5563]">15 tickets handled</span>
                    </div>
                </div>
                <div className="flex flex-row items-center p-4 w-full bg-[#F9FAFB] rounded-xl gap-4">
                    <img src="" alt="" className="h-12 w-12 rounded-full" />
                    <div className="flex flex-col flex-1 justify-center items-start">
                        <h3 className="text-[#111827] ">Mike Johnson</h3>
                        <span className="text-[#4B5563]">Senior Technician</span>
                    </div>
                    <div className="flex flex-col justify-center items-end">
                        <Badge className="rounded-full" variant="green">Available</Badge>
                        <span className="text-[#4B5563]">15 tickets handled</span>
                    </div>
                </div>
                <div className="flex flex-row items-center p-4 w-full bg-[#F9FAFB] rounded-xl gap-4">
                    <img src="" alt="" className="h-12 w-12 rounded-full" />
                    <div className="flex flex-col flex-1 justify-center items-start">
                        <h3 className="text-[#111827] ">Mike Johnson</h3>
                        <span className="text-[#4B5563]">Senior Technician</span>
                    </div>
                    <div className="flex flex-col justify-center items-end">
                        <Badge className="rounded-full" variant="green">Available</Badge>
                        <span className="text-[#4B5563]">15 tickets handled</span>
                    </div>
                </div>
                <div className="flex flex-row items-center p-4 w-full bg-[#F9FAFB] rounded-xl gap-4">
                    <img src="" alt="" className="h-12 w-12 rounded-full" />
                    <div className="flex flex-col flex-1 justify-center items-start">
                        <h3 className="text-[#111827] ">Mike Johnson</h3>
                        <span className="text-[#4B5563]">Senior Technician</span>
                    </div>
                    <div className="flex flex-col justify-center items-end">
                        <Badge className="rounded-full" variant="green">Available</Badge>
                        <span className="text-[#4B5563]">15 tickets handled</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default TechnicianStatusCard
