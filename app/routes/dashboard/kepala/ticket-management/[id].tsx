import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader } from "~/components/ui/card";

import TicketDetailCard from "~/components/dashboard/kepala/TicketDetailCard";
import { ArrowUp, Paperclip } from "lucide-react";
import { Textarea } from "~/components/ui/textarea";
import { Progress } from "~/components/ui/progress";
import AssetDetailDialog from "~/components/dialog/AssetDetailDialog";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useGetTicketDetail } from "~/hooks/api/ticket/useGetTicketDetail";
import { useEscalateTicket } from "~/hooks/api/escalation/useEscalateTicket";
import EscalateTicketDialog from "~/components/dialog/kepala/EscalateDialog";
import { useUpdateEscalateTicket } from "~/hooks/api/escalation/useUpdateEscalateTicket";
import SuccessEscalateDialog from "~/components/dialog/kepala/EscalateSuccessDialog";
import type { Log } from "~/types/api/ticket";
import moment from "moment";
import TicketChatCard from "~/components/dashboard/TicketChatCard";
import { useUserStore } from "~/stores/useUserStore";

const DashboardPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [escalate, setEscalate] = useState(false);
  const [open, setOpen] = useState(false);
  const [escalateSuccess, setEscalateSuccess] = useState(false);
  const { fetchUser, user, loading } = useUserStore();
  const ticket = useGetTicketDetail(id!);
  const escalateMutation = useEscalateTicket();
  const updateEscalationMutation = useUpdateEscalateTicket();

  const ticketDetail = ticket?.data;
  useEffect(() => {
    fetchUser();
  }, []);
  console.log(user);

  const handleEscalate = (reason: string) => {
    const destination =
      user?.role === "admin-seksi" && ticketDetail.type === "service_request"
        ? "bidang"
        : user?.role === "admin-bidang"
          ? "opd"
          : "seksi";

    escalateMutation.mutate(
      {
        ticketId: parseInt(id ?? ""),
        description: reason,
        destination: destination,
      },
      {
        onSuccess() {
          setEscalate(false);
          setEscalateSuccess(true);
        },
      }
    );
  };

  return (
    <>
      <SuccessEscalateDialog
        open={escalateSuccess}
        onOpenChange={setEscalateSuccess}
      />

      <AssetDetailDialog open={open} onOpenChange={setOpen} />

      <EscalateTicketDialog
        ticket={ticketDetail}
        open={escalate}
        isPending={
          escalateMutation.isPending || updateEscalationMutation.isPending
        }
        onOpenChange={setEscalate}
        onConfirm={handleEscalate}
      />

      <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
        Ticket Details - Open
      </h1>
      <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
        Manage and update this open ticket as you handle the issue.
      </p>

      <TicketDetailCard
        refetch={ticket.refetch}
        ticket={ticketDetail}
        setOpen={setOpen}
      />

      <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
        <CardContent className="p-0 space-y-4">
          <h3 className="text-xl text-[#1F2937]">Description</h3>
          <p className="text-[#374151]">{ticketDetail?.description}</p>

          <a className="flex items-center gap-2 text-blue-600 text-sm hover:underline">
            <Paperclip className="w-4 h-4" />
            See attached file
          </a>

          <div className="grid grid-cols-4 gap-3">
            {ticketDetail?.attachments?.map(
              (attachment: any, index: number) => (
                <img
                  key={index}
                  src={`${import.meta.env.VITE_API_URL}/storage/${attachment.file_path}`}
                  className="rounded-xl w-full h-24 object-cover"
                />
              )
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
        <CardContent className="p-0 space-y-4">
          <h3 className="text-xl text-[#1F2937]">Technician Work Log</h3>

          <Textarea
            placeholder="Describe your actions or progress..."
            className="min-h-[120px]"
          />

          <Button className="w-fit bg-[#E5E7EB] text-[#374151] hover:bg-[#bbbdc0] rounded-md">
            Add Progress Note
          </Button>

          <div className="space-y-1">
            <p className="text-sm font-medium text-[#374151]">Progress</p>
            <Progress value={70} className="h-3 rounded-full" />
            <p className="text-xs text-gray-500">
              Last updated: 07/10/2025 – 13:20
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
        <CardContent className="p-0 space-y-3">
          <h3 className="text-xl text-[#1F2937]">Escalation</h3>
          <p className="text-[#374151]">
            If you cannot resolve this issue, you can escalate it.
          </p>

          <Button
            onClick={() => setEscalate(true)}
            className="w-full bg-[#013A63] hover:bg-[#01497C] text-white py-6 text-base font-medium"
          >
            <ArrowUp /> Escalate Ticket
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
              {ticketDetail?.log.map((item: Log, index: number) => (
                <div key={index} className="relative">
                  <div className="w-3 h-3 bg-[#0189C8] rounded-full absolute -left-[26px] top-1.5"></div>
                  <div
                    className={`w-0.5 ${index == ticketDetail?.log.length - 1 ? "h-0" : "h-[calc(100%+24px+8px)]"} border border-[#0189C8] absolute -left-[21px] top-1.5`}
                  ></div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {item.desc}{" "}
                    {moment(item.created_at).format("DD MMM YYYY - HH:mm")}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <TicketChatCard status={ticketDetail?.status} id={id!} />
      </div>
    </>
  );
};

export default DashboardPage;
