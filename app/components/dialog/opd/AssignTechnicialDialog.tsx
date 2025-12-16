import React, { useState } from "react";
import { Button } from "~/components/ui/button";
import {
    Dialog,
    DialogContent,
} from "~/components/ui/dialog";
import { X, User, Building, Calendar, Star, CheckCircle2, Circle } from "lucide-react";
import { useGetTeknisi } from "~/hooks/api/teknisi/useGetTeknisi";
import type { Ticket } from "~/types/api/ticket";

// --- Types ---
interface Technician {
    id: string;
    name: string;
    role: string;
    status: "Available" | "Busy";
    currentLoad: string;
    rating: number;
    tags: string;
    avatarUrl: string; // Placeholder URL
}

interface AssignTechnicianDialogProps {
    open: boolean;
    ticket: Ticket;
    isPending?: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (technicianId: number) => void;
}

const AssignTechnicianDialog = ({
    open,
    ticket,
    isPending,
    onOpenChange,
    onSubmit,
}: AssignTechnicianDialogProps) => {
    const [selectedTechId, setSelectedTechId] = useState<number>(1);
    const { data } = useGetTeknisi({})
    console.log(data)

    if (!ticket)
        return

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="sm:max-w-5xl max-w-4xl p-0 overflow-hidden rounded-xl border-0 font-[Instrument_Sans] bg-white gap-0"
            >
                {/* --- Header --- */}
                <div className="bg-[#013763] text-white p-6 flex justify-between items-start relative">
                    <div className="w-full text-center">
                        <h2 className="text-xl font-semibold">Assign Technician</h2>
                        <p className="text-sm text-blue-100 mt-1">
                            Assign a qualified technician to handle this ticket
                        </p>
                    </div>
                    <button
                        onClick={() => onOpenChange(false)}
                        className="absolute right-6 top-6 text-white/80 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-8 max-h-[80vh] overflow-y-auto">
                    {/* --- Ticket Details Section --- */}
                    <div className="flex justify-between items-start mb-6">
                        <div className="space-y-2">
                            <h3 className="text-lg font-medium text-gray-900">{ticket.title}</h3>
                            <div className="flex gap-2">
                                <span className="bg-red-50 text-red-500 px-3 py-1 rounded-full text-xs font-medium">
                                    {ticket.priority}
                                </span>
                                <span className="bg-blue-50 text-blue-500 px-3 py-1 rounded-full text-xs font-medium">
                                    {ticket.category!.name}
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-gray-400 block">Ticket ID</span>
                            <span className="text-gray-700 font-medium">{ticket.code}</span>
                        </div>
                    </div>

                    {/* --- Description & Asset Grid --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8 border-b border-gray-100 pb-8">
                        {/* Left Column: Issue Description */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Issue Description</h4>
                            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                {ticket.description}
                            </p>

                            <div className="space-y-3 text-sm text-gray-600">
                                <div className="flex items-center gap-3">
                                    <User size={16} className="text-gray-400" />
                                    <span>
                                        Reported by: <span className="font-medium text-gray-900">{ticket.reporter!.name}</span>
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Building size={16} className="text-gray-400" />
                                    <span>Department: ICT Office, Building A</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Calendar size={16} className="text-gray-400" />
                                    <span>Created: Oct 6, 2025 - 09:00 AM</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Asset Details */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Asset Details</h4>
                            <div className="bg-gray-50 rounded-lg p-5">
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Device Type:</span>
                                        <span className="text-gray-900 font-medium">Air Conditioner</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Location:</span>
                                        <span className="text-gray-900 font-medium">Floor 3, Room 301</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Asset ID:</span>
                                        <span className="text-gray-900 font-medium">AC-MTG-202-11</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">OS:</span>
                                        <span className="text-gray-900 font-medium">Daikin Split 1.5 PK</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Last Service:</span>
                                        <span className="text-gray-900 font-medium">Oct 15, 2024</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- Select Technician Section --- */}
                    <div>
                        <div className="mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Select Technician</h3>
                            <p className="text-sm text-gray-500">
                                Choose an available technician based on expertise and workload
                            </p>
                        </div>

                        <div className="space-y-4">
                            {data?.data.map(teknisi =>
                                <div
                                    key={teknisi.id}
                                    onClick={() => setSelectedTechId(teknisi.id)}
                                    className={`
                    relative flex items-center p-4 rounded-xl border transition-all cursor-pointer
                    ${selectedTechId === teknisi.id
                                            ? "border-blue-500 bg-white ring-1 ring-blue-500 shadow-sm"
                                            : "border-gray-200 bg-white hover:border-gray-300"
                                        }
                  `}
                                >
                                    {/* Avatar */}
                                    <div className="h-12 w-12 rounded-full overflow-hidden bg-gray-200 shrink-0 mr-4">
                                        <img
                                            src={teknisi.name}
                                            alt={teknisi.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{teknisi.name}</h4>
                                                <p className="text-sm text-gray-500">{teknisi.role}</p>

                                                <div className="flex items-center gap-3 mt-2">
                                                    <span
                                                        className={`text-xs px-2 py-0.5 rounded ${teknisi.status === "available"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-yellow-100 text-yellow-700"
                                                            }`}
                                                    >
                                                        {teknisi.status}
                                                    </span>
                                                    <span className="text-xs text-gray-400">
                                                        Current Load: {teknisi.quota}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="text-right flex flex-col items-end gap-3">
                                                <div className="flex items-center gap-1">
                                                    <Star className="fill-yellow-400 text-yellow-400 w-4 h-4" />
                                                    <span className="font-semibold text-gray-900 text-sm">{teknisi.rating_today}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="ml-6">
                                        {selectedTechId === teknisi.id ? (
                                            <div className="text-[#0070F3]">
                                                <div className="w-5 h-5 rounded-full border-[5px] border-current"></div>
                                            </div>
                                        ) : (
                                            <div className="text-gray-300">
                                                <Circle className="w-5 h-5" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-white">
                    <Button
                        disabled={isPending}
                        variant="outline"
                        size="lg"
                        onClick={() => onOpenChange(false)}
                        className="bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 rounded-lg px-6"
                    >
                        Cancel
                    </Button>
                    <Button
                        disabled={isPending}
                        size="lg"
                        onClick={() => onSubmit(selectedTechId)}
                        className="bg-[#013763] hover:bg-[#01497C] text-white rounded-lg px-8"
                    >
                        Submit
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AssignTechnicianDialog;