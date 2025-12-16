import StatisticCard from "~/components/dashboard/kepala/StatisticCard"
import TicketCard from "~/components/dashboard/kepala/TicketCard"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "~/components/ui/select"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "~/components/ui/pagination"
import TicketDetailCard from "~/components/dashboard/kepala/TicketDetailCard"
import { Paperclip } from "lucide-react"
import { Textarea } from "~/components/ui/textarea"
import { Progress } from "~/components/ui/progress"
import AssetDetailDialog from "~/components/dialog/AssetDetailDialog"
import { useState } from "react"

const DashboardPage = () => {
    const timeline = [
        {
            title: "Submitted",
            desc: "Ticket created by John Doe – 06/10/2025, 09:00",
        },
        {
            title: "Assigned",
            desc: "Assigned to Michael Andrew – 06/10/2025, 10:30",
        },
        {
            title: "In Progress",
            desc: "Technician checked in – 07/10/2025, 08:00",
        },
        {
            title: "Progress Note",
            desc: "Updated by technician – 07/10/2025, 11:15",
        },
    ];

    const messages = [
        {
            from: "Technician",
            time: "10:20 AM",
            text: "I'll check the compressor and temperature sensor.",
            type: "sent",
        },
        {
            from: "Reporter",
            time: "10:15 AM",
            text: "AC is still not cooling properly.",
            type: "received",
        },
        {
            from: "Technician",
            time: "10:20 AM",
            text: "Understood, I'll recheck the compressor and temperature sensor.",
            type: "sent",
        },
    ];

    const [open, setOpen] = useState(false)

    return (
        <>
            <AssetDetailDialog open={open} onOpenChange={setOpen} />
            <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Ticket Details - Open
            </h1>
            <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
                Manage and update this open ticket as you handle the issue.
            </p>

            <TicketDetailCard setOpen={setOpen} />

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardContent className="p-0 space-y-4">
                    <h3 className="text-xl text-[#1F2937]">Description</h3>
                    <p className="text-[#374151] leading-relaxed">
                        The air conditioning system in the server room has been malfunctioning since yesterday morning.
                        The temperature has risen to 28°C which is causing concerns about server overheating.
                        The system appears to be running but not cooling effectively.
                    </p>

                    <a href="#" className="flex items-center gap-2 text-blue-600 text-sm hover:underline">
                        <Paperclip className="w-4 h-4" />
                        See attached file
                    </a>

                    <div className="grid grid-cols-4 gap-3">
                        <img
                            src="/img/sample-1.jpg"
                            className="rounded-xl w-full h-24 object-cover"
                        />
                        <img
                            src="/img/sample-2.jpg"
                            className="rounded-xl w-full h-24 object-cover"
                        />
                        <img
                            src="/img/sample-3.jpg"
                            className="rounded-xl w-full h-24 object-cover"
                        />
                        <img
                            src="/img/sample-4.jpg"
                            className="rounded-xl w-full h-24 object-cover"
                        />
                    </div>
                </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
                <CardContent className="p-0 space-y-4">
                    <h3 className="text-xl text-[#1F2937]">Technician Work Log</h3>


                    <Textarea
                        placeholder="Describe your actions or progress taken on this issue..."
                        className="min-h-[120px]"
                    />


                    <Button className="w-fit bg-[#E5E7EB] text-[#374151] hover:bg-[#bbbdc0] rounded-md">Add Progress Note</Button>

                    <div className="space-y-1">
                        <p className="text-sm font-medium text-[#374151]">Progress</p>
                        <Progress value={70} className="h-3 rounded-full" />
                        <p className="text-xs text-gray-500">Last updated: 07/10/2025 – 13:20</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 font-[Instrument_Sans]">
                <CardContent className="p-0 space-y-3">
                    <h3 className="text-xl text-[#374151]">Escalation</h3>
                    <p className="text-[#374151] leading-relaxed mb-1">
                        If you cannot resolve this issue, you can escalate it to a higher division.
                    </p>
                    <Button className="w-full bg-[#013A63] hover:bg-[#01497C] text-white rounded-xl py-6 text-base font-medium">
                        ↑ Escalate Ticket
                    </Button>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-6 w-full font-[Instrument_Sans]">
                    <CardHeader className="p-0">
                        <h2 className="text-lg text-[#1F2937]">Activity Timeline</h2>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="relative ml-3 pl-6 space-y-8">
                            {timeline.map((item, index) => (
                                <div key={index} className="relative">
                                    <div className="w-3 h-3 bg-[#0189C8] rounded-full absolute -left-[26px] top-1.5"></div>
                                    <div className={`w-0.5 ${index == timeline.length - 1 ? 'h-0' : 'h-[calc(100%+24px+8px)]'} border border-[#0189C8] absolute -left-[21px] top-1.5`}></div>
                                    <p className="font-medium text-gray-800">{item.title}</p>
                                    <p className="text-sm text-gray-500">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                <Card className="p-6 w-full font-[Instrument_Sans]">
                    <CardHeader className="p-0">
                        <h2 className="text-lg text-[#1F2937]">Chat Log</h2>
                    </CardHeader>
                    <CardContent className="space-y-4 p-0">
                        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                            {messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`max-w-[70%] px-4 py-2 rounded-lg text-white text-sm leading-relaxed ${msg.type === "sent"
                                        ? "bg-[#0189C8] ml-auto text-white"
                                        : "bg-[#E5E7EB] text-[#1F2937]"
                                        }`}
                                >
                                    <p className={msg.type === 'sent' ? 'text-white' : 'text-[#1F2937]'}>{msg.text}</p>
                                    <p
                                        className={`text-xs mt-1 ${msg.type === "sent" ? "text-white" : "text-[#6B7280]"
                                            }`}
                                    >
                                        {msg.from} – {msg.time}
                                    </p>
                                </div>
                            ))}
                        </div>


                        <div className="flex items-center gap-2 pt-4">
                            <input
                                type="text"
                                placeholder="Type your message..."
                                className="flex-1 border rounded-lg px-3 py-2 text-sm"
                            />
                            <Button className="px-6">Send</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

export default DashboardPage
