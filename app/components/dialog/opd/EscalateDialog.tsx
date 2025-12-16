import React, { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import {
    Dialog,
    DialogContent,
} from "~/components/ui/dialog";
import { Badge } from "~/components/ui/badge"; // Opsional, atau pakai div biasa
import { X, Building2, Info } from "lucide-react";
import type { Ticket } from "~/types/api/ticket";
import { Spinner } from "~/components/ui/spinner";

interface EscalateTicketDialogProps {
    open: boolean;
    ticket: Ticket;
    isPending?: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: (reason: string) => void;
}

const EscalateTicketDialog = ({
    open,
    ticket,
    isPending,
    onOpenChange,
    onConfirm,
}: EscalateTicketDialogProps) => {
    const [reason, setReason] = useState("")

    const handleConfirm = () => {
        onConfirm(reason)
    }

    if (!ticket)
        return

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="sm:max-w-3xl p-0 gap-0 overflow-hidden rounded-xl border-0 font-[Instrument_Sans] bg-white"
            >
                {/* --- Header Section (Custom Dark Blue) --- */}
                <div className="bg-[#013763] text-white p-6 relative flex flex-col items-center justify-center text-center">
                    <h2 className="text-xl font-semibold">Escalate Ticket</h2>
                    <p className="text-sm text-blue-100/80 mt-1">
                        Forward this ticket to city-level administration
                    </p>

                    <button
                        onClick={() => onOpenChange(false)}
                        className="absolute right-6 top-6 text-white/70 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* --- Body Content --- */}
                <div className="p-8 max-h-[80vh] overflow-y-auto">

                    {/* Section 1: Ticket Information */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-medium text-gray-700">Ticket Information</h3>
                            <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full font-medium">
                                Read Only
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Ticket ID */}
                            <div className="space-y-2">
                                <Label className="text-gray-500 font-normal">Ticket ID</Label>
                                <div className="bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700 font-medium">
                                    {ticket.code}
                                </div>
                            </div>

                            {/* Priority - Custom Styling for Dot */}
                            <div className="space-y-2">
                                <Label className="text-gray-500 font-normal">Priority</Label>
                                <div className="bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red-500 block"></span>
                                    <span className="text-red-500 font-medium">{ticket.priority}</span>
                                </div>
                            </div>

                            {/* Issue */}
                            <div className="space-y-2 md:col-span-2">
                                <Label className="text-gray-500 font-normal">Issue</Label>
                                <div className="bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700">
                                    {ticket.title}
                                </div>
                            </div>

                            {/* Current Unit */}
                            <div className="space-y-2 md:col-span-2">
                                <Label className="text-gray-500 font-normal">Current Unit</Label>
                                <div className="bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-700">
                                    OPD Admin - IT Support
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-gray-100 my-8 w-full"></div>
                    </div>

                    {/* Section 2: Escalation Details */}
                    <div className="mb-6">
                        <h3 className="text-lg font-medium text-gray-700 mb-4">Escalation Details</h3>

                        {/* Next Destination Card */}
                        <div className="space-y-2 mb-6">
                            <Label className="text-gray-500 font-normal">Next Destination Unit</Label>
                            <div className="bg-[#EEF2FF] border border-[#E0E7FF] rounded-lg p-4 flex items-start gap-4">
                                <div className="bg-[#4F46E5] p-2 rounded-md shrink-0">
                                    <Building2 className="text-white w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-[#1F2937] font-medium text-sm">
                                        City Admin - Central IT Division
                                    </h4>
                                    <div className="flex items-center gap-1 mt-1">
                                        <Info className="w-3 h-3 text-[#4F46E5]" />
                                        <span className="text-xs text-[#4F46E5] font-medium">Auto-assigned by system</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Reason Textarea */}
                        <div className="space-y-2 mb-6">
                            <Label className="text-gray-500 font-normal">
                                Reason for Escalation <span className="text-red-500">*</span>
                            </Label>
                            <Textarea
                                value={reason}
                                onChange={e => setReason(e.target.value)}
                                placeholder="Issue requires city-level infrastructure access."
                                className="min-h-[100px] border-gray-200 focus-visible:ring-[#013763] resize-none"
                            />
                        </div>

                        {/* System Notes Alert */}
                        <div className="bg-[#F0F7FF] border-l-4 border-[#3B82F6] rounded-r-lg p-4 flex gap-3">
                            <div className="bg-[#3B82F6] rounded-md p-1 h-fit shrink-0">
                                <Info className="text-white w-4 h-4" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-[#1E40AF] text-sm font-semibold">System Notes</h4>
                                <p className="text-[#1E40AF]/80 text-xs leading-relaxed">
                                    The system will automatically forward this ticket to the designated city-level admin and notify all related parties.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Footer Buttons --- */}
                <div className="p-6 pt-2 pb-8 flex justify-end gap-3 bg-white">
                    <Button
                        variant="ghost"
                        disabled={isPending}
                        onClick={() => onOpenChange(false)}
                        className="bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900 rounded-md px-6"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        disabled={isPending}
                        className="bg-[#013763] hover:bg-[#01497C] text-white rounded-md px-6"
                    >
                        {isPending ? <Spinner /> : "Confirm Escalation"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default EscalateTicketDialog;