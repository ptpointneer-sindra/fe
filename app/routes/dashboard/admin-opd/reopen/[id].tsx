import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import TicketDetailCard from "~/components/dashboard/kepala/TicketDetailCard"
import { ArrowLeft, CheckCircle, Circle, RefreshCw } from "lucide-react"
import AssetDetailDialog from "~/components/dialog/AssetDetailDialog"
import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useGetReopenDetail } from "~/hooks/api/reopen/useGetReopenDetail"
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog"
import BigAlertDialog from "~/components/dialog/BigAlertDialog"
import { useUpdateReopen } from "~/hooks/api/reopen/useUpdateReopen"

const DashboardPage = () => {
    const { id } = useParams();
    const ticket = useGetReopenDetail(id!);

    const [close, setClose] = useState(false)
    const [closeSuccess, setCloseSuccess] = useState(false)

    const [confirm, setConfirm] = useState(false)
    const [confirmSuccess, setConfirmSuccess] = useState(false)

    const [open, setOpen] = useState(false)
    const navigate = useNavigate()
    const reopenDetail = ticket?.data;
    const ticketDetail = ticket?.data?.ticket;

    console.log(reopenDetail)

    const updateMutation = useUpdateReopen()

    const handleReopen = () => {
        updateMutation.mutate({ id: id!, data: { status: "approved" } }, {
            onSuccess: () => {
                setConfirm(false)
                setConfirmSuccess(true)
                ticket.refetch()
            }
        })
    }

    const handleReject = () => {
        updateMutation.mutate({ id: id!, data: { status: "rejected" } }, {
            onSuccess: () => {
                setClose(false)
                setCloseSuccess(true)
                ticket.refetch()
            }
        })
    }

    const REASONS = [
        { id: 'issue-persists', label: 'Issue Persists' },
        { id: 'new-symptoms', label: 'New Symptoms Appeared' },
        { id: 'solution-didnt-work', label: "Provided Solution Didn't Work" },
        { id: 'other-reason', label: 'Other Reason' },
    ];

    if (!ticketDetail)
        return

    return (
        <>
            <ConfirmFormActionDialog
                description="Are you sure you want to reopen this ticket?"
                title="The ticket status will change to In Progress and assigned back to you."
                confirmText="Yes"
                cancelText="No"
                open={confirm}
                onOpenChange={setConfirm}
                onConfirm={handleReopen}
                isPending={updateMutation.isPending} />
            <BigAlertDialog
                title="Ticket Reopened Successfully!"
                description="The ticket has been reopened and reassigned to you for further handling."
                open={confirmSuccess}
                onOpenChange={setConfirmSuccess}
                confirmText="OK" />
            <ConfirmFormActionDialog
                description="Are you sure you want to reject this reopen ticket?"
                title="The reopen request will be declined and the ticket will remain closed."
                confirmText="Yes"
                cancelText="No"
                open={close}
                onOpenChange={setClose}
                onConfirm={handleReject}
                isPending={updateMutation.isPending} />
            <BigAlertDialog
                title="Reopen Request Rejected!"
                description="The reopen request has been declined. The ticket remains in closed status."
                open={closeSuccess}
                onOpenChange={setCloseSuccess}
                confirmText="OK" />
            <AssetDetailDialog open={open} onOpenChange={setOpen} />
            <div className="flex flex-row items-center mb-6 md:mb-8 gap-4">
                <Button onClick={() => navigate('/dashboard/teknisi/ticket')} className="bg-[#013A63] hover:bg-[#01497C] text-white" size={"icon"}><ArrowLeft /></Button>
                <div className="flex flex-col">
                    <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl mb-1">
                        Reopen Request Review
                    </h1>
                    <p className="font-[Instrument_Sans] text-[#4B5563] ">
                        Review the user's reopen request details before confirming.
                    </p>
                </div>
            </div>

            <TicketDetailCard ticket={ticketDetail} setOpen={setOpen} refetch={ticket.refetch} />

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans] bg-white">
                <CardContent className="p-0 space-y-6">

                    <div className="flex items-center gap-2 text-[#1F2937]">
                        <RefreshCw className="w-5 h-5 text-gray-600" />
                        <h3 className="text-lg font-semibold">Reopen Details</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        <div className="space-y-3">
                            <h4 className="text-sm text-gray-500 font-medium mb-2">Reason for Reopening</h4>

                            {REASONS.map((item) => {
                                const isSelected = reopenDetail?.reason === item.id;

                                return (
                                    <div
                                        key={item.id}
                                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${isSelected
                                            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                                            : "border-transparent hover:bg-gray-50 text-gray-400"
                                            }`}
                                    >
                                        {isSelected ? (
                                            <CheckCircle className="w-5 h-5 fill-emerald-600 text-white" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-gray-300" />
                                        )}
                                        <span className={`text-sm ${isSelected ? "font-medium" : ""}`}>
                                            {item.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="space-y-3">
                            <h4 className="text-sm text-gray-500 font-medium mb-2">Attached Files</h4>
                            <div className="space-y-3">
                                <div className="w-full h-24 bg-gray-100 rounded-xl overflow-hidden border border-gray-100">
                                    <img
                                        src={import.meta.env.VITE_API_URL + "/storage/" + reopenDetail?.attachment}
                                        alt="Attachment 1"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <h4 className="text-sm text-gray-500 font-medium mb-2">Additional Details</h4>
                        <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-600 text-sm leading-relaxed">
                            {reopenDetail?.detail || "The solution provided initially seemed to work, but after restarting the system, the same error appeared again..."}
                        </div>
                    </div>

                </CardContent>
            </Card>
            {reopenDetail?.status == 'pending' && (
                <div className="flex w-full justify-end items-end gap-4">
                    <Button size={"lg"} variant={"outline"} onClick={() => setClose(true)}>
                        Reject Request
                    </Button>
                    <Button size={"lg"} variant={"secondary"} onClick={() => setConfirm(true)}>
                        Confirm Reopen
                    </Button>
                </div>
            )}
        </>
    )
}

export default DashboardPage
