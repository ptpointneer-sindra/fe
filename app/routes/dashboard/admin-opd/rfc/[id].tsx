import { useNavigate, useParams } from "react-router";
// import { useGetRfc } from "~/hooks/api/rfc/useGetRfc" // Uncomment jika sudah siap
import {
    ArrowLeft,
    Ticket,
    User,
    FileText,
    Paperclip,
    Download,
    FileIcon,
    FileSpreadsheet,
    ImageIcon,
    NotebookPen
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { useGetRfcDetail } from "~/hooks/api/rfc/useGetRfcDetail";
import moment from "moment";
import { useUpdateRfc } from "~/hooks/api/rfc/useUpdateRfc";
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog";
import { useState } from "react";
import BigAlertDialog from "~/components/dialog/BigAlertDialog";
import { useSendRfcToConfig } from "~/hooks/api/rfc/useSendRfcToConfig";

const mockData = {
    ticketInfo: {
        number: "TKT-2025-002",
        submissionDate: "January 15, 2025",
        requester: "John Mitchell",
        status: "Pending"
    },
    technician: {
        name: "Alex Rodriguez",
        priority: "High",
        item: "Printer Head EPSON 3310",
        handlingStatus: "In Progress"
    },
    description: {
        text: "The current network infrastructure is experiencing significant performance degradation, particularly during peak hours (9 AM - 5 PM). Users are reporting slow file transfers, delayed email synchronization, and frequent timeout errors when accessing cloud-based applications.",
        proposal: "Proposed changes include upgrading the main network switch from 1Gbps to 10Gbps, implementing Quality of Service (QoS) protocols, and optimizing bandwidth allocation across departments. This upgrade will improve overall network performance by approximately 80% and reduce latency issues.",
        costs: [
            { item: "Network Switch Upgrade", price: "$2,500" },
            { item: "Configuration & Setup", price: "$800" },
            { item: "Testing & Validation", price: "$400" },
        ],
        total: "$3,700"
    },
    attachments: [
        { name: "network_analysis.pdf", type: "pdf" },
        { name: "current_setup.jpg", type: "image" },
        { name: "current_setup.xml", type: "xls" },
    ],
    notes: {
        content: "Initial assessment completed on January 14th. Network monitoring tools show consistent packet loss during peak hours. Recommend immediate action to prevent further service degradation. All necessary equipment has been identified and quoted.",
        updated: "January 15, 2025 at 2:30 PM"
    }
};

const RFCPage = () => {
    const { id } = useParams();
    const getRfc = useGetRfcDetail(id!);
    const updateRfc = useUpdateRfc();
    const sendRfc = useSendRfcToConfig()
    const navigate = useNavigate()

    const [sendConfirm, setSendConfirm] = useState(false)
    const [sendReject, setSendReject] = useState(false)
    const [confirmSuccess, setConfirmSuccess] = useState(false)
    const [rejectSuccess, setRejectSuccess] = useState(false)

    const rfcData = getRfc.data?.data

    const handleReject = () => {
        updateRfc.mutate({
            id: id!,
            body: {
                status: 'rejected'
            }
        }, {
            onSuccess: () => {
                setSendReject(false)
                setRejectSuccess(true)
                getRfc.refetch()
            }
        })
    }

    const handleSendConfig = () => {
        sendRfc.mutate(id!, {
            onSuccess: () => {
                setSendConfirm(false)
                setConfirmSuccess(true)
                getRfc.refetch()
            }
        })
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Pending": return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-none";
            case "High": return "bg-orange-100 text-orange-700 hover:bg-orange-100 border-none";
            case "In Progress": return "bg-blue-100 text-blue-700 hover:bg-blue-100 border-none";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    const getFileIcon = (type: string) => {
        if (type === 'pdf') return <FileIcon className="h-5 w-5 text-red-500" />;
        if (type === 'image') return <ImageIcon className="h-5 w-5 text-green-500" />;
        return <FileSpreadsheet className="h-5 w-5 text-emerald-600" />;
    };

    return (
        <>
            <ConfirmFormActionDialog
                title="Are you sure want to Send to Config & Change?"
                description="This action will forward the ticket for further review and approval"
                open={sendConfirm}
                onOpenChange={setSendConfirm}
                onConfirm={handleSendConfig}
                isPending={sendRfc.isPending}
                confirmText="Yes"
                cancelText="No" />
            <ConfirmFormActionDialog
                title="Are you sure want to reject this RFC?"
                description="This action will mark the RFC as rejected and cannot be undone"
                open={sendReject}
                onOpenChange={setSendReject}
                onConfirm={handleReject}
                isPending={updateRfc.isPending}
                confirmText="Yes"
                cancelText="No" />
            <BigAlertDialog
                title="Request for Change Sent"
                description="Request for Change has been sent successfully"
                open={confirmSuccess}
                onOpenChange={setConfirmSuccess}
                confirmText="" />
            <BigAlertDialog
                title="Request for Change Rejected"
                description="Request for Change has been declined"
                open={rejectSuccess}
                onOpenChange={setRejectSuccess}
                confirmText="" />
            <div className="min-h-screen bg-gray-50/50 p-6 font-['Instrument_Sans']">
                <div className="mb-6 flex flex-row gap-6 items-center">
                    <Button onClick={() => navigate('/dashboard/admin-opd/rfc')} variant="ghost" size="icon-lg" className="bg-[#0F385C] hover:bg-[#0a2742] text-white">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex flex-col">
                        <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                            RFC-2025-01 - Network Speed Issue
                        </h1>
                        <p className="font-[Poppins] text-[#4B5563]">
                            Request for Change Details
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 space-y-6">

                        <Card className="shadow-sm border-gray-200">
                            <CardHeader className="">
                                <CardTitle className="text-lg font-medium flex items-center gap-2 text-gray-800">
                                    <Ticket className="h-5 w-5 text-blue-600" />
                                    Ticket Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Ticket Number</p>
                                        <p className="font-medium text-gray-900">{rfcData?.ticket?.code}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Submission Date</p>
                                        <p className="font-medium text-gray-900">{moment(rfcData?.ticket?.created_at).format("MMMM DD, YYYY")}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Requester Name</p>
                                        <p className="font-medium text-gray-900">{rfcData?.reporter?.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Current Status</p>
                                        <Badge className={getStatusColor(rfcData?.ticket?.status ?? '')}>
                                            {rfcData?.ticket?.status}
                                        </Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Technician Details Card */}
                        <Card className="shadow-sm border-gray-200">
                            <CardHeader className="">
                                <CardTitle className="text-lg font-medium flex items-center gap-2 text-gray-800">
                                    <User className="h-5 w-5 text-green-600" />
                                    Technician Details & Report
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Technician Name</p>
                                        <p className="font-medium text-gray-900">{rfcData?.ticket?.assignees?.find(a => a.role == 'teknisi')?.name}</p>
                                    </div>
                                    <div className="flex items-start flex-col">
                                        <p className="text-sm text-gray-500 mb-1">Priority Level</p>
                                        <Badge variant="outline" className={`${getStatusColor(rfcData?.ticket?.priority ?? '')} border border-orange-200`}>
                                            {rfcData?.ticket?.priority ?? ''}
                                        </Badge>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Reported Item</p>
                                        <p className="font-medium text-gray-900">{mockData.technician.item}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Handling Status</p>
                                        <Badge className={getStatusColor(rfcData?.status ?? '')}>
                                            {rfcData?.status ?? ''}
                                        </Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-sm border-gray-200">
                            <CardHeader className="">
                                <CardTitle className="text-lg font-medium flex items-center gap-2 text-gray-800">
                                    <FileText className="h-5 w-5 text-purple-600" />
                                    Description of Change
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 text-gray-600 leading-relaxed">
                                <p>{rfcData?.description}</p>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="space-y-6">
                        <Card className="shadow-sm border-gray-200">
                            <CardHeader className="">
                                <CardTitle className="text-lg font-medium flex items-center gap-2 text-gray-800">
                                    <Paperclip className="h-5 w-5 text-gray-500" />
                                    Attachments
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {rfcData?.attachments?.map((file, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            {getFileIcon("")}
                                            <span className="text-sm font-medium text-gray-700">{file.file_path.split("/")[file.file_path.split("/").length - 1]}</span>
                                        </div>
                                        <a href={`${import.meta.env.VITE_API_URL}/storage/${file.file_path}`} target="_blank" rel="noopener noreferrer">
                                            <Download className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                                        </a>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                        {rfcData?.config_comment && (
                            <Card className="shadow-sm border-gray-200">
                                <CardHeader className="">
                                    <CardTitle className="text-lg font-medium flex items-center gap-2 text-gray-800">
                                        <NotebookPen className="h-5 w-5 text-red-500" />
                                        Technician Notes
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="bg-red-50 border border-red-100 rounded-lg p-4">
                                        <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                                            {rfcData?.config_comment}
                                        </p>
                                        <div className="flex items-center text-xs text-gray-500">
                                            <span className="inline-block w-3 h-3 mr-1">🕒</span>
                                            Last updated: {moment(rfcData?.updated_at).format("MMM HH YYYY, HH:mm a")}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        <div className="grid grid-cols-2 gap-3 pt-2">
                            {rfcData?.status == 'pending' && (
                                <>
                                    <Button onClick={() => setSendReject(true)} variant="outline" className="w-full border-[#0F385C] text-gray-700 hover:bg-[#0a2742] h-12">
                                        Reject
                                    </Button>
                                    <Button onClick={() => setSendConfirm(true)} className="w-full bg-[#0F385C] hover:bg-[#0a2742] text-white h-12">
                                        Send to Config & Change
                                    </Button>
                                </>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default RFCPage;