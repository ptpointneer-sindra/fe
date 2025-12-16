import moment from "moment"
import { Badge } from "~/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "~/components/ui/table"
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket"


const RecentTicketTable = () => {
    const ticket = useGetTicket({ category: '', perPage: 15, priority: '', search: '', status: '', page: 1 })

    if (ticket.isPending)
        return

    const renderPriority = (priority: string) => {
        switch (priority) {
            case 'low':
                return <Badge className="rounded-full" variant="green">Low</Badge>
            case 'medium':
                return <Badge className="rounded-full" variant="yellow">Medium</Badge>
            case 'high':
                return <Badge className="rounded-full" variant="red">High</Badge>
        }
    }

    const renderStatus = (priority: string) => {
        switch (priority) {
            case 'pending':
                return <Badge className="rounded-full" variant="yellow">Pending</Badge>
            case 'in_progress':
                return <Badge className="rounded-full" variant="default">In Progress</Badge>
            case 'resolved':
                return <Badge className="rounded-full" variant="green">Resolved</Badge>
        }
    }

    return (
        <Card className="w-full gap-2">
            <CardHeader className="pb-0">
                <CardTitle className="text-[#1F2937] font-semibold font-[Instrument_Sans]">
                    Recent Tickets
                </CardTitle>
            </CardHeader>

            <CardContent className="pt-0 w-full h-full">
                <Table className="font-[Instrument_Sans]">
                    <TableHeader className="font-medium text-[#374151]">
                        <TableRow>
                            <TableHead className="p-4 text-center">Ticket ID</TableHead>
                            <TableHead className="text-center">Subject</TableHead>
                            <TableHead className="text-center">Priority</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="text-center">Assigned To</TableHead>
                            <TableHead className="text-center">Created</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody className="font-[Inter] text-sm text-[#374151]">
                        {ticket.data?.data.data.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium p-4 text-center text-[#111827]">{invoice.code}</TableCell>
                                <TableCell className="text-center">{invoice.title}</TableCell>
                                <TableCell className="text-center text-[#4B5563]">{renderPriority(invoice.priority)}</TableCell>
                                <TableCell className="text-center">{renderStatus(invoice.status)}</TableCell>
                                <TableCell className="text-center">{invoice.assignees?.find((a: any) => a.role == 'teknisi')?.name}</TableCell>
                                <TableCell className="text-center text-[#6B7280]">{moment(invoice.created_at).fromNow()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

    )
}

export default RecentTicketTable