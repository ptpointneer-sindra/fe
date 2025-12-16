import React from "react";
import { Card, CardHeader, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Skeleton } from "~/components/ui/skeleton";
import { MapPin, Calendar } from "lucide-react";
import type { Ticket } from "~/types/api/ticket";
import { Link } from "react-router";


interface TicketCardProps {
  ticket: Ticket;
  getBadgeVariant: (v: string) => string;
}

const UserTicketCard: React.FC<TicketCardProps> & {
  Skeleton: React.FC;
} = ({ ticket, getBadgeVariant }) => {
  return (
    <Card key={ticket.id} className="gap-2">
      <CardHeader className="p-0 pb-0 px-6">
        <div className="flex flex-row items-center gap-2 w-full h-fit">
          <Badge className={getBadgeVariant("default")}>
            {ticket.code}
          </Badge>
          <Badge className={getBadgeVariant(ticket.priority)}>
            {ticket.priority.toUpperCase()}
          </Badge>
          <Badge className={getBadgeVariant(ticket.status)}>
            {ticket.status.toUpperCase()}
          </Badge>
          <div className="flex flex-1 justify-end">
            <Button className="w-24 h-10" variant="secondary" asChild>
              <Link to={`/my-ticket/${ticket.id}`}>
              Detail
              </Link>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <h3 className="text-xl mb-2">{ticket.title}</h3>
        <p className="text-gray-600 mb-4">{ticket.description}</p>

        <div className="flex flex-row gap-4 mb-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{ticket.instansi?.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Due: {ticket.deadline_at ?? "Not set"}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Skeleton Version
UserTicketCard.Skeleton = () => {
  return (
    <Card className="gap-2">
      <CardHeader className="p-0 pb-0 px-6">
        <div className="flex flex-row items-center gap-2 w-full h-fit">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-16" />
          <div className="flex flex-1 justify-end">
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Skeleton className="h-6 w-48 mb-2" />
        <Skeleton className="h-4 w-full mb-4" />

        <div className="flex flex-row gap-4 mb-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>

          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserTicketCard;