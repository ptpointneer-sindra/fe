import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "~/components/ui/select";
import moment from "moment";
import type { Ticket } from "~/types/api/ticket";
import { useUpdateTicket } from "~/hooks/api/ticket/useUpdateTicket";
import { useState } from "react";
import { toast } from "sonner";

const TicketDetailCard = ({ ticket, setOpen, refetch }: { ticket: Ticket, setOpen: (value: boolean) => void, refetch: () => void }) => {

  const updateTicket = useUpdateTicket()
  const [status, setStatus] = useState(ticket?.status)
  const [type, setType] = useState(ticket?.type)

  const technician = ticket?.assignees?.find((a: any) => a.role == 'teknisi')

  const handleChangeType = async (type: "service_request" | "incident") => {
    if (updateTicket.isPending || !ticket?.id) return

    try {
      await toast.promise(
        updateTicket.mutateAsync({
          id: String(ticket.id),
          data: { type },
        }),
        {
          loading: "Mengubah tipe...",
          success: "Tipe berhasil diubah",
          error: "Gagal mengubah tipe",
        }
      )

      setType(type)
      refetch()
    } catch (err) {
      console.error(err)
    }
  }

  const handleChangeStatus = async (
    status: "open" | "in_progress" | "resolved" | "closed"
  ) => {
    if (updateTicket.isPending || !ticket?.id) return

    try {
      await toast.promise(
        updateTicket.mutateAsync({
          id: String(ticket.id),
          data: { status },
        }),
        {
          loading: "Mengubah status...",
          success: "Status berhasil diubah",
          error: "Gagal mengubah status",
        }
      )
      setStatus(status)
      refetch()
    } catch (err) {
      console.error(err)
    }
  }


  if (!ticket) {
    return <div>Loading...</div>;
  }

  return (
    <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
      <CardContent className="p-0">
        <div className="grid grid-cols-2 gap-y-6 font-[Instrument_Sans]">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#6B7280]">Ticket ID</p>
              <p className="text-lg font-medium text-[#1F2937]">{ticket.code}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280]">Subject</p>
              <p className="text-lg font-medium text-[#1F2937]">{ticket.title}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280]">Creator / Reporter</p>
              <p className="text-lg font-medium text-[#1F2937]">{ticket.reporter!.name}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280]">Category</p>
              <p className="text-lg font-medium text-[#1F2937]">{ticket.category!.name}</p>
            </div>

            <div className="flex flex-row items-center gap-2">
              <p className="text-sm text-[#6B7280]">Priority</p>
              <Badge className="bg-red-100 text-red-700 px-3 py-1 rounded-xl text-sm">{ticket.priority}</Badge>
            </div>

            <div className="flex flex-row gap-2">
              <p className="text-sm text-[#6B7280]">Related Asset</p>
              <a onClick={() => setOpen(true)} className="text-blue-600 hover:underline text-sm font-medium">
                See Asset Details
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#6B7280]">Date Created</p>
              <p className="font-medium text-[#1F2937]">{moment(ticket.created_at).format('DD/MM/YYYY')}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280]">Deadline</p>
              <p className="font-medium text-[#1F2937]">{ticket.deadline_at ? moment(ticket.deadline_at).format('DD/MM/YYYY - HH:mm') : '-'}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280]">Time Remaining</p>
              <p className="text-orange-600 font-medium">{ticket.deadline_at ? moment(ticket.deadline_at).fromNow() : '-'}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280]">Assigned Technician</p>
              <p className="font-medium text-[#1F2937]">{technician ? technician.name : '-'}</p>
            </div>

            <div>
              <p className="text-sm text-[#6B7280] mb-1">Status</p>
              <Select defaultValue={ticket.status ?? undefined} onValueChange={handleChangeStatus}>
                <SelectTrigger className="w-full md:w-[240px] bg-white">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Opened</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <p className="text-sm text-[#6B7280] mb-1">Type</p>
              <Select defaultValue={ticket.type ?? undefined} onValueChange={handleChangeType} disabled={ticket.type != null}>
                <SelectTrigger className="w-full md:w-[240px] bg-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="service_request">Service Request</SelectItem>
                  <SelectItem value="incident">Incident</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default TicketDetailCard