import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader } from "~/components/ui/card";

import TicketDetailCard from "~/components/dashboard/admin-opd/TicketDetailCard";
import { ArrowLeft, Paperclip } from "lucide-react";
import { Progress } from "~/components/ui/progress";
import AssetDetailDialog from "~/components/dialog/AssetDetailDialog";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useGetTicketDetail } from "~/hooks/api/ticket/useGetTicketDetail";
import AssignTechnicianDialog from "~/components/dialog/opd/AssignTechnicialDialog";
import EscalateTicketDialog from "~/components/dialog/opd/EscalateDialog";
import { useEscalateTicket } from "~/hooks/api/escalation/useEscalateTicket";
import type { Assignee, Log } from "~/types/api/ticket";
import moment from "moment";
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog";
import { useUpdateTicket } from "~/hooks/api/ticket/useUpdateTicket";
import { toast } from "sonner";
import BigAlertDialog from "~/components/dialog/BigAlertDialog";
import FeedbackCard from "~/components/dashboard/TicketFeedbackCard";

const DashboardPage = () => {
  const { id } = useParams();
  const ticket = useGetTicketDetail(id!);
  const [open, setOpen] = useState(false);
  const [assign, setAssign] = useState(false);
  const [escalate, setEscalate] = useState(false);
  const [close, setClose] = useState(false);
  const [closeSuccess, setCloseSuccess] = useState(false);
  const [assignSuccess, setAssignSuccess] = useState(false);
  const navigate = useNavigate();
  const escalateMutation = useEscalateTicket();
  const updateMutation = useUpdateTicket();
  const ticketDetail = ticket?.data;

  const technician = ticketDetail?.assignees.find(
    (a: any) => a.role == "teknisi"
  );

  const handleEscalate = (reason: string) => {
    escalateMutation.mutate(
      {
        ticketId: parseInt(id ?? ""),
        description: reason,
        destination: "kota",
      },
      {
        onSuccess: () => {
          setEscalate(false);
          toast.success("Ticket escalated successfully");
          ticket.refetch();
        },
        onError: () => {
          toast.error("Failed to escalate ticket");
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

  const handleAssign = (techId: number) => {
    if (updateMutation.isPending) return;
    const assignees = ticketDetail?.assignees.map((a: Assignee) => a.id);
    updateMutation.mutate(
      { id: id!, data: { assignees: [...assignees, techId] } },
      {
        onSuccess: () => {
          setAssignSuccess(true);
          ticket.refetch();
        },
        onError: () => {
          setClose(false);
          toast.error("Error closing ticket");
        },
      }
    );
  };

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
      <BigAlertDialog
        title="Assignment Confirmed"
        description="Technician successfully assigned to the ticket"
        open={assignSuccess}
        onOpenChange={setAssignSuccess}
        confirmText="OK"
      />
      <AssignTechnicianDialog
        ticket={ticketDetail}
        open={assign}
        onOpenChange={setAssign}
        onSubmit={handleAssign}
        isPending={updateMutation.isPending}
      />
      <EscalateTicketDialog
        ticket={ticketDetail}
        open={escalate}
        isPending={escalateMutation.isPending}
        onOpenChange={setEscalate}
        onConfirm={handleEscalate}
      />
      <AssetDetailDialog open={open} onOpenChange={setOpen} />
      <div className="flex flex-row items-center mb-6 md:mb-8 gap-4">
        <Button
          onClick={() => navigate("/dashboard/admin-opd/ticket-management")}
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

          <a
            href="#"
            className="flex items-center gap-2 text-blue-600 text-sm hover:underline"
          >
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
        <div className="flex flex-col gap-6">
          {ticketDetail?.feedback && (
            <FeedbackCard
              rating={ticketDetail?.feedback.rating}
              feedback={ticketDetail?.feedback.feedback}
            />
          )}
          {ticketDetail?.status == "resolved" && (
            <div className="grid grid-col-2 gap-3">
              <Button
                onClick={() => setClose(true)}
                className="w-full col-span-2 bg-[#013A63] hover:bg-[#01497C] text-white text-base font-medium"
                size="lg"
              >
                Close Ticket
              </Button>
            </div>
          )}
          {!(
            ticketDetail?.status == "resolved" ||
            ticketDetail?.status == "closed"
          ) && (
            <>
              <Card className="p-6 rounded-2xl shadow-sm border border-gray-200 font-[Instrument_Sans]">
                <CardContent className="p-0 space-y-4">
                  <h3 className="text-xl text-[#1F2937]">
                    Technician Work Log
                  </h3>

                  <div className="space-y-1">
                    <div className="flex flex-row justify-between">
                      <p className="text-sm text-[#374151]">Progress</p>
                      <p className="text-sm text-[#374151]">70%</p>
                    </div>
                    <Progress value={70} className="h-3 rounded-full" />
                    <p className="text-xs text-gray-500">
                      Last updated: 07/10/2025 – 13:20
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="grid grid-col-2 gap-3">
                <Button
                  disabled={technician != null}
                  onClick={() => setAssign(true)}
                  className="w-full col-span-1 bg-[#013A63] hover:bg-[#01497C] text-white text-base font-medium"
                  size="lg"
                >
                  Assign Ticket
                </Button>
                <Button
                  onClick={() => setEscalate(true)}
                  className="w-full col-span-1 bg-[#013A63] hover:bg-[#01497C] text-white text-base font-medium"
                  size="lg"
                >
                  Escalate Ticket
                </Button>
                <Button
                  onClick={() => setClose(true)}
                  className="w-full col-span-2 bg-[#013A63] hover:bg-[#01497C] text-white text-base font-medium"
                  size="lg"
                >
                  Close Ticket
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
