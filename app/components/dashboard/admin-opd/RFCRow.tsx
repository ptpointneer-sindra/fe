import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";
import { ChevronRight } from "lucide-react";
import type { Rfc } from "~/types/api/rfc";
import moment from "moment";

export type RfcStatus = "Pending" | "Approved" | "Done" | "Rejected";

export interface RfcItemProps {
    rfc: Rfc
    onClick?: () => void;
}

export const RfcRow: React.FC<RfcItemProps> = ({ rfc, onClick }) => {
    const statusColor: string = {
        Pending: "bg-[#FEF9C3] text-[#854D0E]",
        Approved: "bg-[#DCFCE7] text-[#166534]",
        Done: "bg-[#DBEAFE] text-[#1E40AF]",
        Rejected: "bg-[#FEE2E2] text-[#991B1B]",
    }[rfc.status] || "bg-gray-100 text-gray-700";

    return (
        <Card
            className="w-full cursor-pointer hover:bg-gray-50 transition"
            onClick={onClick}
        >
            <CardContent className="flex justify-between items-center">
                <div className="space-y-1">
                    <h3 className="text-base font-medium text-[#111827]">{rfc.ticket?.title}</h3>
                    <p className="text-sm text-[#4B5563]">{rfc.ticket?.code}</p>
                    <div className="flex items-center gap-3 mt-1">
                        <Badge className={cn("text-xs px-2 py-0.5 rounded-full", statusColor)}>{rfc.status}</Badge>
                        <span className="text-xs text-[#6B7280]">Submitted: {moment(rfc.created_at).format("MMM DD, YYYY")}</span>
                        <span className="text-xs text-[#6B7280]">Updated: {moment(rfc.updated_at).format("MMM DD, YYYY")}</span>
                    </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
            </CardContent>
        </Card>
    );
};

