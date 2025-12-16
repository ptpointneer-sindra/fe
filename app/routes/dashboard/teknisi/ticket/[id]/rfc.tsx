import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"

import TicketDetailCard from "~/components/dashboard/kepala/TicketDetailCard"
import { ArrowLeft, ArrowUp, Check, CloudUpload, ImageIcon, Paperclip, Send, Settings } from "lucide-react"
import { Progress } from "~/components/ui/progress"
import AssetDetailDialog from "~/components/dialog/AssetDetailDialog"
import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useGetTicketDetail } from "~/hooks/api/ticket/useGetTicketDetail"
import { Textarea } from "~/components/ui/textarea"
import EscalateDialog from "~/components/dialog/teknisi/EscalateDialog"
import SuccessEscalateDialog from "~/components/dialog/teknisi/EscalateSuccessDialog"
import { useEscalateTicket } from "~/hooks/api/escalation/useEscalateTicket"
import type { Log } from "~/types/api/ticket"
import moment from "moment"
import { Label } from "~/components/ui/label"
import { Input } from "~/components/ui/input"
import { useSendRfcToConfig } from "~/hooks/api/rfc/useSendRfcToConfig"
import { useCreateRfc } from "~/hooks/api/rfc/useCreateRfc"
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog"
import BigAlertDialog from "~/components/dialog/BigAlertDialog"

const DashboardPage = () => {
    const { id } = useParams();
    const ticket = useGetTicketDetail(id!);
    const [confirm, setConfirm] = useState(false)
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()
    const ticketDetail = ticket?.data;
    const sendRfc = useCreateRfc()

    const [desc, setDesc] = useState("")
    const [files, setFiles] = useState<File[]>([]);

    const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = Array.from(e.target.files || []);
        setFiles(prev => [...prev, ...selected]);
    };


    const handleConfirm = () => {
        sendRfc.mutate({ ticket_id: parseInt(id!), description: desc!, attachments: files }, {
            onSuccess: () => {
                setConfirm(false)
                setSuccess(true)
            },
            onError: () => {
                setConfirm(false)
            }
        })
    }

    if (!ticketDetail)
        return

    return (
        <>
            <ConfirmFormActionDialog
                title="Are you sure you want to send this RFC form?"
                description="Please confirm that all change details are correct before submission."
                confirmText="Yes"
                cancelText="No"
                open={confirm}
                onOpenChange={setConfirm}
                onConfirm={handleConfirm}
                isPending={sendRfc.isPending} />
            <BigAlertDialog
                title="RFC Form Submitted Successfully!"
                description="Your RFC form has been sent to the Admin OPD for review."
                confirmText="OK"
                open={success}
                onOpenChange={setSuccess}
            />
            <div className="flex flex-row items-center mb-6 md:mb-8 gap-4">
                <Button onClick={() => navigate('/dashboard/teknisi/ticket')} className="bg-[#013A63] hover:bg-[#01497C] text-white" size={"icon"}><ArrowLeft /></Button>
                <div className="flex flex-col">
                    <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl mb-1">
                        Ticket Details - Open
                    </h1>
                    <p className="font-[Instrument_Sans] text-[#4B5563] ">
                        Manage and update this open ticket as you handle the issue.
                    </p>
                </div>
            </div>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardHeader className="p-0">
                    <CardTitle className="text-xl font-semibold">RFC Identification</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 p-0">

                    <div className="space-y-2">
                        <Label htmlFor="rfc-number" className="text-gray-500">RFC Number</Label>
                        <Input
                            id="rfc-number"
                            value="RFC-2025-0112"
                            readOnly
                            className="bg-gray-50/50 h-12"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="linked-ticket" className="text-gray-500">Linked Ticket</Label>
                        <Input
                            id="linked-ticket"
                            value={ticketDetail.code}
                            readOnly
                            className="bg-gray-50/50 h-12"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="requester" className="text-gray-500">Requester Name</Label>
                        <Input
                            id="requester"
                            value={ticketDetail.reporter.name}
                            readOnly
                            className="bg-gray-50/50 h-12"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="department" className="text-gray-500">Department</Label>
                        <Input
                            id="department"
                            value={ticketDetail.instansi.name}
                            readOnly
                            className="bg-gray-50/50 h-12"
                        />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="submission-date" className="text-gray-500">Submission Date</Label>
                        <div className="w-full md:w-1/2">
                            <Input
                                id="submission-date"
                                value={moment(ticketDetail.created_at).format("DD/MM/YYYY - HH:mm a")}
                                readOnly
                                className="bg-gray-50/50 h-12"
                            />
                        </div>
                    </div>

                </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardHeader className="p-0">
                    <CardTitle className="text-xl font-semibold">Issue Description</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">

                    <div className="bg-slate-50 p-4 rounded-md border text-gray-700 text-sm leading-relaxed">
                        {ticketDetail.description}
                    </div>

                    <div className="flex items-center text-blue-600 hover:underline cursor-pointer text-sm font-medium">
                        <Paperclip className="w-4 h-4 mr-2" />
                        See attached file
                    </div>

                    <div className="grid grid-cols-4 gap-3">
                        {ticketDetail.attachments.map((attachment: any) => (
                            <img
                                src={import.meta.env.VITE_API_BASE_URL + attachment.file_path}
                                className="rounded-xl w-full h-24 object-cover"
                            />
                        ))}
                    </div>

                </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardHeader className="p-0">
                    <CardTitle className="text-xl font-semibold">Change Request Details</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">

                    <div className="space-y-2">
                        <Label htmlFor="change-details">Change Details <span className="text-red-500">*</span></Label>
                        <Textarea
                            value={desc}
                            onChange={e => setDesc(e.target.value)}
                            id="change-details"
                            placeholder="Explain the proposed change or replacement in detail, including affected components or configurations."
                            className="min-h-[100px] resize-none"
                        />
                    </div>

                </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardHeader className="p-0">
                    <CardTitle className="text-xl font-semibold">Supporting Evidence</CardTitle>
                    <p className="text-sm text-gray-500">Attach photos or documents that show the issue or damage requiring replacement.</p>
                </CardHeader>
                <CardContent className="p-0">
                    <div
                        className="border-2 border-dashed border-gray-300 rounded-lg p-10 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => document.getElementById("file-input")?.click()}
                    >
                        <input
                            id="file-input"
                            type="file"
                            multiple
                            className="hidden"
                            onChange={handleFiles} />
                        <div className="bg-gray-100 p-3 rounded-full mb-4">
                            <CloudUpload className="w-8 h-8 text-gray-500" />
                        </div>
                        <p className="text-gray-600 mb-4">Drag and drop files here, or click to browse</p>
                        <Button variant="default" className="bg-[#0284c7] hover:bg-[#0274b0]">
                            <div className="flex items-center gap-2">
                                Choose Files
                            </div>
                        </Button>
                    </div>
                    {files.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                            {files.map((file, i) => (
                                <div key={i} className="p-2 border rounded-lg flex flex-col items-center">
                                    {file.type.startsWith("image/") ? (
                                        <img
                                            className="w-full h-24 object-cover rounded-md"
                                            src={URL.createObjectURL(file)}
                                        />
                                    ) : (
                                        <div className="flex items-center gap-2 text-sm">
                                            <Paperclip className="w-4 h-4" /> {file.name}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardContent className="p-0">
                    <Button onClick={() => setConfirm(true)} size="lg" className="w-full bg-[#0f3c66] hover:bg-[#0b2d4d] text-white py-6 text-lg">
                        <Send className="w-5 h-5 mr-2" />
                        Send RFC Form
                    </Button>
                </CardContent>
            </Card>
        </>
    )
}

export default DashboardPage
