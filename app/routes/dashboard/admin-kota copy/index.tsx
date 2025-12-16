import { Folder } from "lucide-react"
import { useState } from "react"
import MiniTicketCard from "~/components/dashboard/admin-opd/MiniTicketCard"
import StatisticCard from "~/components/dashboard/admin-opd/StatisticCard"
import { ChartPieLabel } from "~/components/dashboard/admin-opd/StatusDistributionCard"
import TicketTrendCard from "~/components/dashboard/admin-opd/TicketTrendCard"
import TicketCard from "~/components/dashboard/kepala/TicketCard"
import CheckSolid from "~/components/icons/CheckSolid"
import ClockSolid from "~/components/icons/ClockSolid"
import TicketIcon from "~/components/icons/Ticket"
import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "~/components/ui/pagination"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket"
import { useGetTicketCategory } from "~/hooks/api/ticket/useGetTicketCategory"

const DashboardPage = () => {
    const ticketCategory = useGetTicketCategory();

    const ticket = useGetTicket({
        perPage: 10,
        priority: '',
        search: '',
        status: '',
        category: ''
    })

    const [state, setState] = useState<'open' | 'closed' | 'reopen'>('open')
    return (
        <div className="w-full">
            <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Tickets Management
            </h1>
            <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
                Monitor your system performance and ticket status
            </p>

            {/* STAT CARDS */}
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
                <StatisticCard
                    icon={
                        <TicketIcon />
                    }
                    title="New Tickets"
                    difference="+12% from yesterday"
                    value="15"
                    colorVariant="blue"
                />

                <StatisticCard
                    icon={
                        <ClockSolid />
                    }
                    title="Pending"
                    difference="-5% from yesterday"
                    value="67"
                    colorVariant="orange"
                />

                <StatisticCard
                    icon={
                        <CheckSolid />
                    }
                    title="Resolved"
                    difference="+18% from yesterday"
                    value="298"
                    colorVariant="green"
                />
            </div>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 mt-8">
                <TicketTrendCard />
                <ChartPieLabel />
            </div>
            <div className="w-full grid grid-cols-3 gap-4 p-0 font-[Instrument_Sans] my-12">
                <Button size="lg" onClick={() => setState('open')} className={`${state == "open" ? "bg-[#013763] hover:bg-[#013763]" : "bg-white text-[#013763] hover:bg-[#013763] hover:text-white border-[#013763] border"} shadow-md`}>Open Tickets</Button>
                <Button size="lg" onClick={() => setState('closed')} className={`${state == "closed" ? "bg-[#013763] hover:bg-[#013763]" : "bg-white text-[#013763] hover:bg-[#013763] hover:text-white border-[#013763] border"} shadow-md`}>Closed Tickets</Button>
                <Button size="lg" onClick={() => setState('reopen')} className={`${state == "reopen" ? "bg-[#013763] hover:bg-[#013763]" : "bg-white text-[#013763] hover:bg-[#013763] hover:text-white border-[#013763] border"} shadow-md`}>Reopen Tickets</Button>
            </div>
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
                                    {ticketCategory.data?.data.map((instansiItem: any) => (
                                        <SelectItem key={instansiItem.id} value={String(instansiItem.id)} className="h-12">
                                            {instansiItem.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="flex flex-row gap-4 font-[Inter]">
                        <Button size="default" className="h-10 bg-[#013763]">Apply Filter</Button>
                        <Button size="default" className="h-10 bg-white border border-[#D1D5DB] text-[#374151]">Reset</Button>
                    </div>
                </CardContent>
            </Card >

            <div className="grid gap-4 grid-cols-3">
                <MiniTicketCard
                    icon={<Folder />}
                    title="Open Tickets"
                    value="3"
                    colorVariant="blue"
                />
                <MiniTicketCard
                    icon={<Folder />}
                    title="Pending Tickets"
                    value="3"
                    colorVariant="orange"
                />
                <MiniTicketCard
                    icon={<Folder />}
                    title="In Progress Tickets"
                    value="3"
                    colorVariant="green"
                />
            </div>

            <Card className="grid grid-cols-1 lg:grid-cols-2 p-3 gap-3 md:p-6 md:gap-6 font-[Instrument_Sans] mt-6">
                {/* {ticket} */}
                <TicketCard
                    id={1}
                    code="TK-003"
                    title="Printer Maintenance"
                    description="Regular maintenance for HP LaserJet printer in HR department."
                    location="Jl. Kuningan No. 78, Jakarta Selatan"
                    dueDate="08/10/2025, 16:00"
                    status="in-progress"
                    priority="low"
                /><TicketCard
                    id={1}
                    code="TK-003"
                    title="Printer Maintenance"
                    description="Regular maintenance for HP LaserJet printer in HR department."
                    location="Jl. Kuningan No. 78, Jakarta Selatan"
                    dueDate="08/10/2025, 16:00"
                    status="in-progress"
                    priority="low"
                /><TicketCard
                    id={1}
                    code="TK-003"
                    title="Printer Maintenance"
                    description="Regular maintenance for HP LaserJet printer in HR department."
                    location="Jl. Kuningan No. 78, Jakarta Selatan"
                    dueDate="08/10/2025, 16:00"
                    status="in-progress"
                    priority="low"
                /><TicketCard
                    id={1}
                    code="TK-003"
                    title="Printer Maintenance"
                    description="Regular maintenance for HP LaserJet printer in HR department."
                    location="Jl. Kuningan No. 78, Jakarta Selatan"
                    dueDate="08/10/2025, 16:00"
                    status="in-progress"
                    priority="low"
                />
            </Card>

            <Card className="flex flex-row justify-between items-center p-4 mt-6">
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
                <Pagination className="justify-end">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </Card>
        </div>
    )
}

export default DashboardPage