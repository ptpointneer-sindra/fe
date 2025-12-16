import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { AlertTriangle } from "lucide-react";

interface BreachCardProps {
    ticketId: string;
    title: string;
    responseTime: string;
    breachTime: string;
    severity: "Low" | "Medium" | "High" | "Critical";
}

const severityColors: Record<string, string> = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-[#FEE2E2] text-[#991B1B]",
    Critical: "bg-[#FFD5A8] text-[#991B1B]",
};

export default function SlaBreachCard({
    ticketId,
    title,
    responseTime,
    breachTime,
    severity,
}: BreachCardProps) {
    return (
        <Card className="rounded-2xl shadow-sm border-l-4 border-t-0 border-r-0 border-b-0 border-red-600 px-4 py-4 font-[Instrument_Sans]">
            <CardContent className="p-0 flex flex-col gap-3">
                {/* Top Section */}
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2">
                        <AlertTriangle className="text-red-600 mt-1" size={20} />
                        <div>
                            <p className="font-semibold text-gray-900 text-lg">{ticketId}</p>
                            <p className="text-gray-600 text-sm">{title}</p>
                        </div>
                    </div>

                    <Badge className={`${severityColors[severity]} px-3 py-1 rounded-full text-xs`}>{severity}</Badge>
                </div>

                {/* Response Time */}
                <p className="text-gray-700 text-sm">Response: {responseTime}</p>

                {/* Breach Indicator */}
                <Badge className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm w-fit">
                    Breach {breachTime}
                </Badge>
            </CardContent>
        </Card>
    );
}
