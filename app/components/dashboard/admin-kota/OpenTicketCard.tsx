import React from "react";
import { Card, CardHeader, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MapPin, Calendar } from "lucide-react";
import type { Ticket } from "~/types/api/ticket";
import { useNavigate } from "react-router";

interface TicketCardProps {
    ticket: Ticket;
    getBadgeVariant: (v: string) => string;
}

const OpenTicketCard: React.FC<TicketCardProps> = ({ ticket, getBadgeVariant }) => {
    const navigate = useNavigate()
    return (
        <Card className="rounded-2xl shadow-md hover:shadow-lg transition-all p-6 font-[Instrument_Sans] gap-0">
            {/* Top Section */}
            <CardHeader className="p-0 mb-4 pb-0">
                <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                        <Badge className={"rounded-full px-3 py-1 " + getBadgeVariant(ticket.priority)}>
                            {ticket.priority.toUpperCase()}
                        </Badge>
                    </div>

                    <Button onClick={() => navigate(`/dashboard/admin-kota/ticket-management/${ticket.id}`)} className="h-9 px-5" variant="secondary">
                        Detail
                    </Button>
                </div>
            </CardHeader>

            <CardContent className="p-0 space-y-4">
                <div>
                    <h3 className="text-xl font-semibold">{ticket.title}</h3>
                    <p className="text-gray-600 mt-1">{ticket.description}</p>
                </div>

                <div className="flex gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {ticket.instansi?.name}
                    </div>

                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Due: {ticket.deadline_at ?? "Not set"}
                    </div>

                    <Badge className={"" + getBadgeVariant("default")}>
                        {ticket.code}
                    </Badge>

                </div>
            </CardContent>
        </Card>
    );
};

export default OpenTicketCard;
