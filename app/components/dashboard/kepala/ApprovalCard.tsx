import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MapPin, CalendarDays, Eye, Check, X } from "lucide-react";

interface ApprovalCardProps {
    id: string;
    ticketId: string;
    title: string;
    description: string;
    category: string;
    createTime: string; // gunakan format string terformat
    priority: string; // "low" | "medium" | "high" | "emergency"
    assignee: string;
    assigneeRole: string;
    assigneePics: string;
    isPending?: boolean;
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
}

export default function ApprovalCard({
    id,
    ticketId,
    title,
    description,
    category,
    createTime,
    priority,
    assignee,
    assigneeRole,
    assigneePics,
    isPending,
    onApprove,
    onReject
}: ApprovalCardProps) {

    const priorityColor: Record<string, string> = {
        low: "bg-[#DCFCE7] text-[#166534]",
        medium: "bg-[#FEF9C3] text-[#854D0E]",
        high: "bg-[#FEE2E2] text-[#991B1B]",
        critical: "bg-red-200 text-red-800",
    };

    return (
        <Card className="p-4 rounded-2xl shadow-md border bg-white font-[Instrument_Sans]">
            <CardContent className="p-0 space-y-3 bg-white">
                <div className="flex items-center">
                    <Badge className={`${priorityColor[priority]} px-3 py-1 rounded-xl text-sm font-medium mr-4`}>
                        {priority.charAt(0).toUpperCase()
                            + priority.slice(1)}
                    </Badge>
                    <span className="text-xs text-black flex-1">{category}</span>
                    <span className="text-sm text-[#6B7280]">{createTime}</span>
                </div>

                <h3 className="text-lg text-[#111827]">{title}</h3>

                <p className="text-[#4B5563] text-sm leading-relaxed">Ticket {ticketId}</p>
                <p className="text-[#374151] leading-relaxed">{description}</p>

                <div className={`flex items-center gap-2 bg-transparent font-medium text-sm`}>
                    <img className="w-8 h-8 rounded-full" src={assigneePics} />
                    <div className="flex flex-col">
                        <span className="text-[#111827] text-sm">{assignee}</span>
                        <span className="text-[#6B7280] text-xs">{assigneeRole}</span>
                    </div>
                </div>

                <div className="flex justify-start items-center pt-2 gap-4">
                    <Button
                        disabled={isPending}
                        onClick={() => onApprove(id)}
                        className="rounded-md px-5 bg-[#16A34A] hover:bg-[#098837] text-white flex-1"
                        size="lg"
                    >
                        <Check />
                        Approve
                    </Button>
                    <Button
                        disabled={isPending}
                        onClick={() => onReject(id)}
                        className="rounded-md px-5 bg-[#DC2626] hover:bg-[#d44747] text-white flex-1"
                        size="lg"
                    >
                        <X />
                        Reject
                    </Button>
                    <Button
                        className="rounded-md px-5 bg-[#F3F4F6] hover:bg-[#b9b9b9] text-[#374151]"
                        size="icon-lg"
                    >
                        <Eye />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
