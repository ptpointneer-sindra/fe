import moment from "moment"
import React, { useEffect, useState } from "react"
import { Badge } from "~/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "~/components/ui/table"
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { CustomPagination } from "~/components/CustomPagination"
import { Link } from "react-router"

interface Props {
    page: number
}

const ActiveTicketTable: React.FC<Props> = ({ page }) => {
    const [pages, setPages] = useState({ current: 0, max: 0 });
    const [filter, setFilter] = useState({
        perPage: 4,
        search: "",
        status: 'active',
        priority: "",
        category: "",
        page: 1,
    });

    useEffect(() => {
        setFilter(prev => ({
            ...prev,
            page: page,
        }));
    }, [page])

    const ticket = useGetTicket(filter)
    const renderPriority = (priority: string) => {
        switch (priority) {
            case 'low':
                return <Badge className="rounded-full" variant="green">Low</Badge>
            case 'medium':
                return <Badge className="rounded-full" variant="yellow">Medium</Badge>
            case 'high':
                return <Badge className="rounded-full" variant="red">High</Badge>
            case 'critical':
                return <Badge className="rounded-full" variant="destructive">Critical</Badge>
        }
    }
    const renderStatus = (priority: string) => {
        switch (priority) {
            case 'open':
                return <Badge className="rounded-full" variant="green">Open</Badge>
            case 'pending':
                return <Badge className="rounded-full" variant="yellow">Pending</Badge>
            case 'in_progress':
                return <Badge className="rounded-full" variant="default">In Progress</Badge>
            case 'resolved':
                return <Badge className="rounded-full" variant="green">Resolved</Badge>
            case 'closed':
                return <Badge className="rounded-full" variant="red">Closed</Badge>
        }
    }

    const handlePageChange = (page: number) => {
        setFilter((prev) => ({
            ...prev,
            page,
        }));
    }

    const handleFilterChange = (field: string, value: any) => {
        setFilter((prev) => ({
            ...prev,
            [field]: value,
        }));
    }

    useEffect(() => {
        if (!ticket.data) return;

        setPages({ current: ticket.data?.data.current_page, max: ticket.data?.data.last_page });
    }, [ticket.data]);

    const renderEscalate = (data: any[]) => {
        if (!data || data.length === 0) return "";
        return data[data.length - 1]?.destination.toUpperCase() ?? "";
    };

    return (
      <Card className="w-full gap-2">
        <CardHeader className="pb-0">
          <CardTitle className="text-[#1F2937] font-semibold font-[Instrument_Sans]">
            Active Tickets
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-0 w-full h-full">
          <Table className="font-[Instrument_Sans]">
            <TableHeader className="font-medium text-[#374151]">
              <TableRow>
                <TableHead className="p-4 text-center">Ticket ID</TableHead>
                <TableHead className="text-center">Title</TableHead>
                <TableHead className="text-center">Category</TableHead>
                <TableHead className="text-center">Priority</TableHead>
                <TableHead className="text-center">SLA Deadline</TableHead>
                <TableHead className="text-center">Time Left</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-center">Escalate</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody className="font-[Inter] text-sm text-[#374151]">
              {ticket?.data?.data?.data.map((invoice) => (
                <TableRow key={invoice?.id}>
                  <TableCell className="font-medium p-4 text-center text-[#111827]">
                    <Link
                      to={`/dashboard/admin-kota/ticket-management/${invoice.id}`}
                      className="bg-gray-100 p-2 rounded-md"
                    >
                      {invoice?.code}
                    </Link>
                  </TableCell>
                  <TableCell className="text-center">{invoice.title}</TableCell>
                  <TableCell className="text-center text-[#4B5563]">
                    {invoice?.category?.name}
                  </TableCell>
                  <TableCell className="text-center text-[#4B5563]">
                    {renderPriority(invoice.priority)}
                  </TableCell>
                  <TableCell className="text-center text-[#6B7280]">
                    {moment(invoice.deadline_at).format("MMM DD, YYYY HH:mm")}
                  </TableCell>
                  <TableCell className="text-center text-[#6B7280]">
                    {moment(invoice.deadline_at).fromNow()}
                  </TableCell>
                  <TableCell className="text-center">
                    {renderStatus(invoice.status)}
                  </TableCell>
                  <TableCell className="text-center text-[#6B7280]">
                    {renderEscalate(invoice?.escalates)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <CustomPagination
              currentPage={pages.current}
              onPageChange={handlePageChange}
              totalPages={pages.max}
            />
          </div>
        </CardContent>
      </Card>
    );
}

export default ActiveTicketTable