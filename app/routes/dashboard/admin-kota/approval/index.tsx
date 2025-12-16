import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { useEffect, useState } from "react"
import ApprovalCard from "~/components/dashboard/kepala/ApprovalCard"
import moment from "moment"
import { useGetTicketEscalations } from "~/hooks/api/escalation/useGetTicketEscalation"
import { useUpdateEscalateTicket } from "~/hooks/api/escalation/useUpdateEscalateTicket"
import ConfirmCancelEscalateDialog from "~/components/dialog/ConfirmCancelEscalateDialog"
import ApprovalSuccessDialog from "~/components/dialog/ApprovalSuccessDialog"
import { CustomPagination } from "~/components/CustomPagination"

const DashboardPage = () => {
    const [state, setState] = useState<'pending' | 'done'>('pending')
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [confirmSuccess, setConfirmSuccess] = useState(false)
    const [rejectEscalate, setRejectEscalate] = useState(false)

    const [pages, setPages] = useState({ current: 0, max: 0 });
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [category, setCategory] = useState("");
    const [filter, setFilter] = useState({
        perPage: 10,
        search: "",
        status: "",
        priority: "",
        category: ''
    });
    const escalations = useGetTicketEscalations(filter)
    const updateEscalation = useUpdateEscalateTicket()

    const handleApproval = (id: string) => {
        updateEscalation.mutate({ id: selectedId!, body: { status: 'approve' } }, {
            onSuccess() {
                setConfirmSuccess(true)
                setSelectedId(null)
                escalations.refetch()
            },
            onError() {

            }
        })
    }

    const handleRejection = () => {
        updateEscalation.mutate({ id: selectedId!, body: { status: 'approve' } }, {
            onSuccess() {
                setRejectEscalate(false)
                escalations.refetch()
            },
            onError() {

            }
        })
    }


    const onRejectPress = (id: string) => {
        setSelectedId(parseInt(id))
        setRejectEscalate(true)
    }

    useEffect(() => {
        if (!escalations.data) return;

        console.log('ticket category data', escalations.data);

        setPages({ current: escalations.data?.data.current_page, max: escalations.data?.data.last_page });
    }, [escalations.data]);

    const apply = () => {
        setFilter({
            perPage: 10,
            search,
            status,
            priority,
            category
        });
    };

    const reset = () => {
        setFilter({
            perPage: 10,
            search: '',
            status: '',
            priority: '',
            category: ''
        });
    };

    const handlePageChange = (page: number) => {
        setFilter((prev) => ({
            ...prev,
            page
        }));
    }

    return (
        <>
            <ConfirmCancelEscalateDialog open={rejectEscalate} onOpenChange={setRejectEscalate} onConfirm={handleRejection} isPending={updateEscalation.isPending} />
            <ApprovalSuccessDialog open={confirmSuccess} onOpenChange={setConfirmSuccess} />
            <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Approval Management
            </h1>
            <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
                Review and approve tickets from Section and Department levels
            </p>

            <Card className="p-2 mb-4">
                <CardContent className="grid grid-cols-2 gap-4 p-0 font-[Instrument_Sans]">
                    <Button size="lg" onClick={() => setState('pending')} className={`${state == "pending" ? "bg-[#013763] hover:bg-[#013763]" : "bg-[#EFF6FF] text-[#2563EB] hover:bg-[#013763] hover:text-white"} shadow-md`}>Pending My Approval</Button>
                    <Button size="lg" onClick={() => setState('done')} className={`${state == "done" ? "bg-[#013763] hover:bg-[#013763]" : "bg-[#EFF6FF] text-[#2563EB] hover:bg-[#013763] hover:text-white"} shadow-md`}>History Approval</Button>
                </CardContent>
            </Card>

            <Card className="shadow-xl mb-8">
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 font-[Inter]">
                        <div className="flex flex-col">
                            <label className="text-[#374151] text-sm font-medium mb-2" htmlFor="">Search Ticket</label>
                            <Input id="" className="h-10 rounded-md px-4" placeholder="Search ticket title or ID" />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-[#374151] text-sm font-medium mb-2">Status</label>
                            <Select defaultValue="all">
                                <SelectTrigger className="w-full" size="lg">
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="opened">Opened</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="resolved">Resolved</SelectItem>
                                    <SelectItem value="closed">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-[#374151] text-sm font-medium mb-2">Priority</label>
                            <Select defaultValue="all">
                                <SelectTrigger className="w-full" size="lg">
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                    <SelectItem value="emergency">Emergency</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-[#374151] text-sm font-medium mb-2">Category</label>
                            <Select defaultValue="all">
                                <SelectTrigger className="w-full" size="lg">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="network-issues">Network Issues</SelectItem>
                                    <SelectItem value="hardware">Hardware</SelectItem>
                                    <SelectItem value="software">Software</SelectItem>
                                    <SelectItem value="security-incidents">Security Incidents</SelectItem>
                                    <SelectItem value="account-profile">Account & Profile</SelectItem>
                                    <SelectItem value="others">Others</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="flex flex-row gap-4 font-[Inter]">
                        <Button size="default" className="h-10 bg-[#013763]" onClick={apply}>Apply Filter</Button>
                        <Button size="default" className="h-10 bg-white border border-[#D1D5DB] text-[#374151]" onClick={reset}>Reset</Button>
                    </div>
                </CardContent>
            </Card >

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-6 font-[Instrument_Sans]">
                {!escalations.isPending && escalations.data && escalations.data?.data.data.map((approval: any) => (
                    <ApprovalCard
                        id={approval.id}
                        key={approval.id}
                        assignee={approval.ticket.reporter.name}
                        assigneePics=""
                        assigneeRole={approval.ticket.reporter.role}
                        category={approval.category?.name}
                        createTime={moment(approval.ticket.created_at).fromNow()}
                        description={approval.ticket.description}
                        priority={approval.ticket.priority}
                        ticketId={approval.ticket.code}
                        title={approval.ticket.title}
                        isPending={updateEscalation.isPending}
                        onApprove={handleApproval}
                        onReject={onRejectPress}
                    />
                ))}
            </div>

            <Card className="flex flex-row justify-between items-center p-4">
                <Select defaultValue="10">
                    <SelectTrigger className="w-3xs" size="lg">
                        <SelectValue placeholder="Select status" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="10">10 tickets</SelectItem>
                        <SelectItem value="20">20 tickets</SelectItem>
                        <SelectItem value="30">30 tickets</SelectItem>
                    </SelectContent>
                </Select>
                <CustomPagination
                    currentPage={pages.current}
                    onPageChange={handlePageChange}
                    totalPages={pages.max}
                />
            </Card>
        </>
    )
}

export default DashboardPage
