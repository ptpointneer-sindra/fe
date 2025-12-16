import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MapPin, CalendarDays } from "lucide-react";
import { Link } from "react-router";

interface TicketCardProps {
    id: number;
    code: string;
    title: string;
    description: string;
    location: string;
    dueDate: string; // gunakan format string terformat
    status: string; // "in-progress" | "pending" | dll
    priority: string; // "low" | "medium" | "high" | "emergency"
    redirectUrl?: string;
}

export default function TicketCard({
    id,
    code,
    title,
    description,
    location,
    dueDate,
    status,
    priority,
    redirectUrl,
}: TicketCardProps) {
    const statusColor: Record<string, string> = {
        "in-progress": "bg-blue-100 text-blue-700",
        pending: "bg-yellow-100 text-yellow-700",
        opened: "bg-gray-100 text-gray-700",
        resolved: "bg-green-100 text-green-700",
        closed: "bg-neutral-200 text-neutral-600",
    };

    const priorityColor: Record<string, string> = {
        low: "bg-[#DCFCE7] text-[#166534]",
        medium: "bg-[#FEF9C3] text-[#854D0E]",
        high: "bg-[#FEE2E2] text-[#991B1B]",
        critical: "bg-red-200 text-red-800",
    };

    return (
        <Card className="p-4 rounded-2xl shadow-sm border border-gray-200">
            <CardContent className="p-0 space-y-3">

                {/* Top Row: Code + Priority */}
                <div className="flex justify-between items-start">
                    <Badge className="bg-blue-100 text-blue-700 px-3 py-1 rounded-xl text-sm font-medium">
                        {code}
                    </Badge>

                    <Badge
                        className={`${priorityColor[priority]} px-3 py-1 rounded-xl text-sm font-medium`}
                    >
                        {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </Badge>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>

                {/* Location */}
                <div className="flex items-start gap-2 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mt-0.5" />
                    <span>{location}</span>
                </div>

                {/* Due Date */}
                <div className={`flex items-center gap-2 ${priorityColor[priority]} bg-transparent font-medium text-sm`}>
                    <CalendarDays className="w-4 h-4" />
                    <span>Due: {dueDate}</span>
                </div>

                {/* Bottom Row: Status + Button */}
                <div className="flex justify-between items-center pt-2">
                    <Badge
                        className={`${statusColor[status]} px-3 py-1 rounded-xl text-sm font-medium`}
                    >
                        {status
                            .split("-")
                            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                            .join(" ")}
                    </Badge>

                    <Button
                        className="rounded-xl px-5 bg-[#012A4A] hover:bg-[#013864] text-white"
                        size="sm"
                        asChild
                    >
                        <Link to={redirectUrl ?? `/dashboard/kepala/ticket-management/${id}`}>
                            Details
                        </Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
