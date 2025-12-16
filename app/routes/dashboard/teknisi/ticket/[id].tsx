import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader } from "~/components/ui/card";

import TicketDetailCard from "~/components/dashboard/kepala/TicketDetailCard";
import { ArrowLeft, ArrowUp, Check, Paperclip, Settings } from "lucide-react";
import { Progress } from "~/components/ui/progress";
import AssetDetailDialog from "~/components/dialog/AssetDetailDialog";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useGetTicketDetail } from "~/hooks/api/ticket/useGetTicketDetail";
import { Textarea } from "~/components/ui/textarea";
import EscalateDialog from "~/components/dialog/teknisi/EscalateDialog";
import SuccessEscalateDialog from "~/components/dialog/teknisi/EscalateSuccessDialog";
import { useEscalateTicket } from "~/hooks/api/escalation/useEscalateTicket";
import type { Log } from "~/types/api/ticket";
import moment from "moment";
import TicketChatCard from "~/components/dashboard/TicketChatCard";
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog";
import BigAlertDialog from "~/components/dialog/BigAlertDialog";
import { useUpdateTicket } from "~/hooks/api/ticket/useUpdateTicket";
import { toast } from "sonner";
import FeedbackCard from "~/components/dashboard/TicketFeedbackCard";
import { useCreateTicketLog } from "~/hooks/api/ticketlog/useCreateTicketLog";

const DashboardPage = () => {
  const { id } = useParams();
  const ticket = useGetTicketDetail(id!);
  const [open, setOpen] = useState(false);
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const [close, setClose] = useState(false);
  const [closeSuccess, setCloseSuccess] = useState(false);
  const [resolve, setResolve] = useState(false);
  const [resolveSuccess, setResolveSuccess] = useState(false);
  const ticketDetail = ticket?.data;
  const escalateMutation = useEscalateTicket();
  const updateMutation = useUpdateTicket();
  const createTicketLog = useCreateTicketLog();
  const [progressNote, setProgressNote] = useState("");
  const handleAddProgressNote = () => {
    if (!progressNote.trim())
      return toast.error("Progress note cannot be empty");

    createTicketLog.mutate(
      {
        ticket_id: parseInt(id!),
        name: progressNote,
      },
      {
        onSuccess: () => {
          toast.success("Progress note added");
          setProgressNote("");
          ticket.refetch();
        },
        onError: () => toast.error("Failed to add progress note"),
      }
    );
  };

  const handleEscalate = () => {
    escalateMutation.mutate(
      {
        ticketId: parseInt(id ?? ""),
        destination:
          ticketDetail.type == "service_request" ? "seksi" : "opd",
      },
      {
        onSuccess: () => {
          setEscalateOpen(false);
          setSuccess(true);
        },
        onError: () => {
          setEscalateOpen(false);
        },
      }
    );
  };

  const handleClose = () => {
    updateMutation.mutate(
      { id: id!, data: { status: "closed" } },
      {
        onSuccess: () => {
          setClose(false);
          setCloseSuccess(true);
          ticket.refetch();
        },
        onError: () => {
          setClose(false);
          toast.error("Error closing ticket");
        },
      }
    );
  };

  const handleResolved = () => {
    updateMutation.mutate(
      { id: id!, data: { status: "resolved" } },
      {
        onSuccess: () => {
          setResolve(false);
          setResolveSuccess(true);
          ticket.refetch();
        },
        onError: () => {
          setResolve(false);
          toast.error("Error closing ticket");
        },
      }
    );
  };

  if (!ticketDetail) return;

  return (
    <>
      <ConfirmFormActionDialog
        description="The ticket status will change to Closed and can no longer be updated."
        title="Are you sure you want to close this ticket?"
        confirmText="Yes"
        cancelText="No"
        open={close}
        onOpenChange={setClose}
        onConfirm={handleClose}
        isPending={updateMutation.isPending}
      />
      <BigAlertDialog
        title="Ticket Closed"
        description="The ticket has been successfully closed"
        open={closeSuccess}
        onOpenChange={setCloseSuccess}
        confirmText="OK"
      />
      <ConfirmFormActionDialog
        description="Are you sure this ticket has been fully resolved?"
        title="You won’t be able to change the status after confirming."
        confirmText="Yes"
        cancelText="No"
        open={resolve}
        onOpenChange={setResolve}
        onConfirm={handleResolved}
        isPending={updateMutation.isPending}
      />
      <BigAlertDialog
        title="Ticket Resolved Successfully!"
        description="The ticket has been marked as resolved and closed in the system."
        open={resolveSuccess}
        onOpenChange={setResolveSuccess}
        confirmText="OK"
      />
      <AssetDetailDialog open={open} onOpenChange={setOpen} />
      <SuccessEscalateDialog open={success} onOpenChange={setSuccess} />
      <EscalateDialog
        open={escalateOpen}
        isPending={escalateMutation.isPending}
        onOpenChange={setEscalateOpen}
        onConfirm={handleEscalate}
      />
      <div className="flex flex-row items-center mb-6 md:mb-8 gap-4">
        <Button
          onClick={() => navigate("/dashboard/teknisi/ticket")}
          className="bg-[#013A63] hover:bg-[#01497C] text-white"
          size={"icon"}
        >
          <ArrowLeft />
        </Button>
        <div className="flex flex-col">
          <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl mb-1">
            Ticket Details - Open
          </h1>
          <p className="font-[Instrument_Sans] text-[#4B5563] ">
            Manage and update this open ticket as you handle the issue.
          </p>
        </div>
      </div>

      <TicketDetailCard
        ticket={ticketDetail}
        setOpen={setOpen}
        refetch={ticket.refetch}
      />

      <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
        <CardContent className="p-0 space-y-4">
          <h3 className="text-xl text-[#1F2937]">Description</h3>
          <p className="text-[#374151] leading-relaxed">
            {ticketDetail?.description}
          </p>

          {ticketDetail?.attachments && ticketDetail.attachments.length > 0 && (
            <>
              <a
                href="#"
                className="flex items-center gap-2 text-blue-600 text-sm hover:underline"
              >
                <Paperclip className="w-4 h-4" />
                See attached file
              </a>

              <div className="grid grid-cols-4 gap-3">
                {ticketDetail.attachments.map((attachment: any) => (
                  <img
                    src={
                      import.meta.env.VITE_API_BASE_URL + attachment.file_path
                    }
                    className="rounded-xl w-full h-24 object-cover"
                  />
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
        <CardContent className="p-0 space-y-4">
          <h3 className="text-xl text-[#1F2937]">Technician Work Log</h3>

          <Textarea
            placeholder="Describe your actions or progress taken on this issue..."
            className="min-h-[120px]"
            value={progressNote}
            onChange={(e) => setProgressNote(e.target.value)}
          />

          <Button
            className="w-fit bg-[#E5E7EB] text-[#374151] hover:bg-[#bbbdc0] rounded-md"
            onClick={handleAddProgressNote}
          >
            Add Progress Note
          </Button>

          <div className="space-y-1">
            <p className="text-sm font-medium text-[#374151]">Progress</p>
            <Progress value={70} className="h-3 rounded-full" />
            <p className="text-xs text-gray-500">
              Last updated:{" "}
              {ticketDetail?.log?.length
                ? moment(
                    ticketDetail.log[ticketDetail.log.length - 1].updated_at
                  ).format("DD MMM YYYY [at] HH:mm")
                : "-"}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 font-[Instrument_Sans]">
        <CardContent className="p-0 space-y-3 w-full">
          <h3 className="text-xl text-[#374151]">Escalation</h3>
          <p className="text-[#374151] leading-relaxed mb-1">
            If you cannot resolve this issue, you can escalate it to a higher
            division.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={() => setEscalateOpen(true)}
              size={"lg"}
              className="bg-[#013A63] hover:bg-[#01497C] text-white"
            >
              <ArrowUp /> Escalate Ticket
            </Button>
            <Button
              onClick={() => navigate(`/dashboard/teknisi/ticket/${id}/rfc`)}
              size={"lg"}
              variant={"secondary"}
              className=""
            >
              <Settings />
              Request RFC
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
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
                    className={`w-0.5 ${index == ticketDetail.log.length - 1 ? "h-0" : "h-[calc(100%+24px+8px)]"} border border-[#0189C8] absolute -left-[21px] top-1.5`}
                  ></div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {item.desc ? item.desc + " -" : ""}{" "}
                    {moment(item.created_at).format("DD/MM/YYYY - HH:mm")}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4">
          <TicketChatCard status={ticketDetail?.status} id={id!} />
          {ticketDetail?.feedback && (
            <FeedbackCard
              rating={ticketDetail?.feedback.rating}
              feedback={ticketDetail?.feedback.feedback}
            />
          )}
        </div>
      </div>

      <Card className="p-6 w-full font-[Instrument_Sans]">
        <CardContent className="flex justify-between items-center w-full">
          <Button size={"lg"} variant={"outline"} className="">
            Close Ticket
          </Button>
          <Button size={"lg"} variant={"secondary"} className="">
            <Check />
            Mark as Resolved
          </Button>
        </CardContent>
      </Card>
    </>
  );
};

export default DashboardPage;
