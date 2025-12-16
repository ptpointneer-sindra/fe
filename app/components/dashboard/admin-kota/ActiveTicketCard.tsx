import { Card } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Progress } from "~/components/ui/progress";

import { AlertTriangle, Droplets, Leaf } from "lucide-react";
import type { Ticket } from "~/types/api/ticket";
import moment from "moment";
import { useNavigate } from "react-router";

interface TicketCardProps {
    ticket: Ticket;
}

const priorityColors = {
    critical: "bg-red-100 text-red-600",
    high: "bg-red-100 text-red-600",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-green-100 text-green-700",
};

const statusColors = {
    closed: "bg-red-100 text-red-700",
    resolved: "bg-green-100 text-green-700",
    "in_progress": "bg-blue-100 text-blue-700",
    pending: "bg-yellow-100 text-yellow-700",
    open: "bg-yellow-100 text-yellow-700",
    default: ''
};

// const categoryColors = {
//     electric: "bg-orange-500",
//     water: "bg-blue-500",
//     park: "bg-green-500",
// };

const calculateDuration = (start: string, end: string | Date | moment.Moment) => {
    if (!start || !end) return "-";

    const startTime = moment(start);
    const endTime = moment(end);

    const diff = moment.duration(endTime.diff(startTime));

    const hours = Math.floor(diff.asHours());
    const minutes = diff.minutes();

    return `${hours}h ${minutes}m`;
};

export default function ActiveTicketCard({ ticket }: TicketCardProps) {
    const navigate = useNavigate()
    const technician = ticket?.assignees?.find((a: any) => a.role == 'teknisi')
    return (
        <Card className="w-full rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="grid grid-cols-[auto,1fr,auto] gap-4 items-start">
                <div className="space-y-1">
                    <div className="flex flex-row justify-between">
                        <div className="">
                            <div className="flex items-center gap-2">
                                <p className="font-semibold text-gray-800">
                                    {ticket.code} – {ticket.title}
                                </p>
                                <Badge className={priorityColors[ticket.priority as 'low' | 'medium' | 'high' | 'critical']}>
                                    {ticket.priority}
                                </Badge>
                            </div>

                            <p className="text-sm text-gray-600">
                                Reported by: {ticket.reporter?.name}
                            </p>

                            <div className="flex items-center text-sm text-gray-500 gap-2">
                                <span>Started: {moment(ticket.created_at).format("MMM DD YYYY, HH:mm a")}</span>
                                <span>•</span>
                                <span className="text-sm text-gray-500">
                                    SLA: {calculateDuration(ticket.created_at, moment())} / {calculateDuration(ticket.created_at, ticket.deadline_at)}
                                </span>
                            </div></div>
                        <div className="flex flex-col items-end gap-2">
                            <Badge className={statusColors[ticket.status]}>
                                {ticket.status}
                            </Badge>
                            <p className="text-sm text-gray-600">
                                Assigned to: {technician?.name}
                            </p>
                            <Button onClick={() => navigate(`/dashboard/admin-kota/ticket-management/${ticket.id}`)} className="bg-[#013763] hover:bg-[#01497C] text-white px-5">
                                Details
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

        </Card>
    );
}
