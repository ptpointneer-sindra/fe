import React from 'react';
import { useNavigate, useParams } from 'react-router';
import moment from 'moment';
import {
    ArrowLeft,
    Clock,
    CheckCircle2,
    Wrench,
    Loader2 // Tambahan icon untuk loading
} from 'lucide-react';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Badge } from '~/components/ui/badge';
import { Separator } from '~/components/ui/separator';
import { useGetTicketDetail } from '~/hooks/api/ticket/useGetTicketDetail';

// --- Interface Definitions ---
export interface Ticket {
    id: number;
    asset_uuid: string;
    reporter_id: number;
    ticket_category_id: number;
    instansi_id: number;
    priority: string;
    code: string;
    type: string | null;
    title: string;
    description: string;
    status: string;
    resolved_at: string | null;
    deadline_at: string | null;
    created_at: string;
    updated_at: string;
    reporter?: { name: string; email: string; avatar_url?: string };
    category?: { name: string };
    assignees?: { name: string; role: string }[];
    instansi?: { name: string };
    log?: { id: number; title: string; description: string; created_at: string; type: string }[];
}

// --- Helper Functions ---

const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
        case 'high': return 'text-red-600 bg-red-50 border-red-100';
        case 'medium': return 'text-orange-600 bg-orange-50 border-orange-100';
        default: return 'text-blue-600 bg-blue-50 border-blue-100';
    }
};

const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
        case 'open': return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-yellow-200">Pending</Badge>;
        case 'closed': return <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200">Resolved</Badge>;
        default: return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200">In Progress</Badge>;
    }
};

const calculateDuration = (start: string, end: string | null) => {
    if (!start) return "-";
    const startTime = moment(start);
    const endTime = end ? moment(end) : moment();
    const diff = moment.duration(endTime.diff(startTime));
    return `${Math.floor(diff.asHours())}h ${diff.minutes()}m`;
};

// --- Sub-Components ---

// 1. Layout untuk Status "OPEN" (Verify Ticket)
const OpenTicketView = ({ ticket }: { ticket: Ticket }) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                {/* Main Details Card */}
                <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-blue-50/50 border-b border-gray-100 pb-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                                    #{ticket.code}
                                    {getStatusBadge(ticket.status)}
                                </h2>
                                <p className="text-blue-600 font-medium mt-1">{ticket.title}</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                            <div>
                                <span className="text-gray-500 block mb-1">Priority:</span>
                                <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getPriorityColor(ticket.priority)}`}>
                                    {ticket.priority.toUpperCase()}
                                </span>
                            </div>
                            <div>
                                <span className="text-gray-500 block mb-1">Category:</span>
                                <span className="font-medium text-gray-900">{ticket.category?.name || '-'}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 block mb-1">Created:</span>
                                <span className="font-medium text-gray-900">{moment(ticket.created_at).format("MMM D, YYYY HH:mm")}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 block mb-1">SLA Deadline:</span>
                                <span className="font-medium text-red-600">{moment(ticket.deadline_at).format("MMM D, YYYY HH:mm")}</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-gray-900 font-medium mb-2">Description</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {ticket.description}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Requester Info */}
                <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base text-gray-600">Requester Information</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={ticket.reporter?.avatar_url} />
                            <AvatarFallback>{ticket.reporter?.name?.substring(0, 2).toUpperCase() || 'UR'}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-gray-900">{ticket.reporter?.name || 'Unknown Reporter'}</p>
                            <p className="text-sm text-gray-500">{ticket.reporter?.email}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Sidebar Statistics */}
            <div className="space-y-6">
                <Card className="border-gray-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-base">Ticket Statistics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">Time Elapsed:</span>
                            <span className="font-medium text-gray-900">{calculateDuration(ticket.created_at, null)}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">SLA Remaining:</span>
                            <span className="font-medium text-red-600">{calculateDuration(moment().toISOString(), ticket.deadline_at)}</span>
                        </div>
                        <Separator />
                        <div className="flex flex-col gap-3 pt-2">
                            <Button className="w-full bg-[#0f3863] hover:bg-[#0a2745]">Assign Ticket</Button>
                            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">Escalate Ticket</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

// 2. Layout untuk Status "Progress" (Timeline View)
const ProgressTicketView = ({ ticket }: { ticket: Ticket }) => {
    const technician = ticket.assignees?.find(a => a.role === 'teknisi') || ticket.assignees?.[0];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                {/* Header Info */}
                <Card className="border-gray-200 shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                                    Ticket #{ticket.code}
                                    {getStatusBadge(ticket.status)}
                                </h2>
                                <p className="text-gray-500 mt-1">{ticket.title}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-2 gap-y-6 gap-x-8 text-sm mb-8">
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Priority</span>
                                <span className={`font-semibold ${ticket.priority === 'High' ? 'text-red-600' : 'text-gray-700'}`}>
                                    {ticket.priority}
                                </span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Assigned To</span>
                                <span className="font-medium text-gray-900">{technician?.name || 'Unassigned'}</span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Category</span>
                                <span className="font-medium text-gray-900">{ticket.category?.name}</span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Department</span>
                                <span className="font-medium text-gray-900">{ticket.instansi?.name}</span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Created</span>
                                <span className="font-medium text-gray-900">{moment(ticket.created_at).format("MMM D, YYYY")}</span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Location</span>
                                <span className="font-medium text-gray-900 truncate" title={ticket.asset_uuid}>{ticket.asset_uuid}</span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Due Date</span>
                                <span className="font-medium text-gray-900">{moment(ticket.deadline_at).format("MMM D, YYYY")}</span>
                            </div>
                            <div>
                                <span className="text-gray-400 block text-xs uppercase tracking-wider mb-1">Reporter</span>
                                <span className="font-medium text-gray-900">{ticket.reporter?.name}</span>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                            <p className="text-gray-700 text-sm leading-relaxed">
                                {ticket.description}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Activity Timeline */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900 mb-6">Activity Timeline</h3>
                    <div className="relative pl-4 border-l-2 border-gray-100 space-y-8">
                        {ticket.log?.map((log, index) => (
                            <div key={index} className="relative pl-6">
                                {/* Icon Indicator */}
                                <div className={`absolute -left-[29px] top-0 p-1.5 rounded-full border-2 border-white shadow-sm
                                    ${index === 0 ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-500'}
                                `}>
                                    {index === 0 ? <CheckCircle2 size={16} /> : <Wrench size={16} />}
                                </div>

                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">{log.title}</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">{log.description}</p>
                                    <span className="text-[11px] text-gray-400 mt-1 block">
                                        {moment(log.created_at).format("h:mm A")}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {/* Fallback Log Init (Ticket Created) */}
                        <div className="relative pl-6">
                            <div className="absolute -left-[29px] top-0 p-1.5 rounded-full border-2 border-white shadow-sm bg-gray-100 text-gray-500">
                                <Clock size={16} />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-gray-900">Ticket Created</h4>
                                <span className="text-[11px] text-gray-400 mt-1 block">
                                    {moment(ticket.created_at).format("h:mm A")}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sidebar Progress */}
            <div className="space-y-6">
                <Card className="border-gray-200 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-base">Progress Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {/* Progress Bar Logic based on Status */}
                        <div className="space-y-2 mb-6">
                            <div className="flex justify-between text-xs text-gray-500 mb-1">
                                <span>Completion Estimate</span>
                                <span>{ticket.status === 'closed' ? '100%' : '50%'}</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${ticket.status === 'closed' ? 'bg-green-500' : 'bg-purple-600'}`}
                                    style={{ width: ticket.status === 'closed' ? '100%' : '50%' }}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                                <span className="block text-2xl font-bold text-gray-900">
                                    {calculateDuration(ticket.created_at, ticket.resolved_at || null)}
                                </span>
                                <span className="text-xs text-gray-500">Time Spent</span>
                            </div>
                            <div>
                                <span className="block text-2xl font-bold text-gray-900">
                                    {ticket.status === 'closed' ? '-' : calculateDuration(moment().toISOString(), ticket.deadline_at)}
                                </span>
                                <span className="text-xs text-gray-500">Remaining</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

// --- MAIN COMPONENT ---

export default function TicketDetail() {
    const { id } = useParams();
    const ticket = useGetTicketDetail(id!);
    const navigate = useNavigate();
    const ticketDetail = ticket?.data;

    // --- 1. HANDLING LOADING & ERROR STATE ---
    if (ticket.isPending) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
        );
    }

    if (ticket.isError || !ticketDetail) {
        return (
            <div className="p-8 text-center text-gray-500">
                Ticket tidak ditemukan atau terjadi kesalahan.
            </div>
        );
    }

    return (
        <div className="font-[Instrument_Sans]">
            {/* Top Navigation */}
            <div className="flex items-center gap-4 mb-2">
                <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-gray-100 rounded-full"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {ticketDetail.status === 'open' ? 'Verify Ticket' : 'Ticket Details'}
                    </h1>
                    <p className="text-sm text-gray-500">
                        {ticketDetail.status === 'open'
                            ? 'Review ticket details and take appropriate action'
                            : 'Manage and track ticket progress'
                        }
                    </p>
                </div>
            </div>

            {/* Conditional Rendering Logic */}
            {ticketDetail.status === 'open' ? (
                <OpenTicketView ticket={ticketDetail} />
            ) : (
                <ProgressTicketView ticket={ticketDetail} />
            )}
        </div>
    );
}