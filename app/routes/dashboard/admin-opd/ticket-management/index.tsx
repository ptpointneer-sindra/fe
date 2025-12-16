import { Folder } from "lucide-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { CustomPagination } from "~/components/CustomPagination";
import MiniTicketCard from "~/components/dashboard/admin-opd/MiniTicketCard";
import ResolutionTrendCard from "~/components/dashboard/admin-opd/ResolutionTrendCard";
import { SLAComplianceChart } from "~/components/dashboard/admin-opd/SLAComplianceChart";
import StatisticCard from "~/components/dashboard/admin-opd/StatisticCard";
import { ChartPieLabel } from "~/components/dashboard/admin-opd/StatusDistributionCard";
import TicketTrendCard from "~/components/dashboard/admin-opd/TicketTrendCard";
import TicketCard from "~/components/dashboard/kepala/TicketCard";
import CheckSolid from "~/components/icons/CheckSolid";
import ClockSolid from "~/components/icons/ClockSolid";
import TicketIcon from "~/components/icons/Ticket";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useGetReopen } from "~/hooks/api/reopen/useGetReopen";
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket";
import { useGetTicketCategory } from "~/hooks/api/ticket/useGetTicketCategory";
import { useGetTicketCount } from "~/hooks/api/ticket/useGetTicketCount";

const DashboardPage = () => {
  const ticketCategory = useGetTicketCategory();
  const { data, isLoading, isError } = useGetTicketCount();
  console.log(data);
  const [pages, setPages] = useState({ current: 0, max: 0 });

  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState<"active" | "closed" | "reopen">("active");

  const [filter, setFilter] = useState({
    perPage: 10,
    search: "",
    status: state as string,
    priority: "",
    category: "",
  });

  useEffect(() => {
    handleFieldChange("status", state);
  }, [state]);

  const { data: ticket } = useGetTicket(filter);
  const { data: reopenTicket } = useGetReopen();

  useEffect(() => {
    if (!ticket) return;

    setPages({
      current: ticket?.data.current_page,
      max: ticket?.data.last_page,
    });
  }, [ticket]);

  const apply = () => {
    setFilter({
      perPage,
      search,
      status,
      priority,
      category,
    });
  };

  const reset = () => {
    setFilter({
      perPage,
      search: "",
      status: "",
      priority: "",
      category: "",
    });
  };

  const handlePageChange = (page: number) => {
    setFilter((prev) => ({
      ...prev,
      page,
    }));
  };
  const handleFieldChange = (key: string, value: any) => {
    setFilter((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handlePerPageChange = (value: string) => {
    const newPerPage = parseInt(value);

    setPerPage(newPerPage);

    setFilter((prev) => ({
      ...prev,
      perPage: newPerPage,
      page: 1,
    }));
  };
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
          icon={<TicketIcon />}
          title="New Tickets"
          difference="+12% from yesterday"
          value={data?.data?.counts?.open}
          colorVariant="blue"
        />

        <StatisticCard
          icon={<ClockSolid />}
          title="Pending"
          difference="-5% from yesterday"
          value={data?.data?.counts?.in_progress}
          colorVariant="orange"
        />

        <StatisticCard
          icon={<CheckSolid />}
          title="Resolved"
          difference="+18% from yesterday"
          value={data?.data?.counts?.resolved}
          colorVariant="green"
        />
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 mt-8">
        <SLAComplianceChart />
        <ResolutionTrendCard />
      </div>
      <div className="w-full grid grid-cols-3 gap-4 p-0 font-[Instrument_Sans] my-12">
        <Button
          size="lg"
          onClick={() => {
            handleFieldChange("status", "active");
            setState("active");
          }}
          className={`${state == "active" ? "bg-[#013763] hover:bg-[#013763]" : "bg-white text-[#013763] hover:bg-[#013763] hover:text-white border-[#013763] border"} shadow-md`}
        >
          Open Tickets
        </Button>
        <Button
          size="lg"
          onClick={() => {
            handleFieldChange("status", "active");
            setState("closed");
          }}
          className={`${state == "closed" ? "bg-[#013763] hover:bg-[#013763]" : "bg-white text-[#013763] hover:bg-[#013763] hover:text-white border-[#013763] border"} shadow-md`}
        >
          Closed Tickets
        </Button>
        <Button
          size="lg"
          onClick={() => setState("reopen")}
          className={`${state == "reopen" ? "bg-[#013763] hover:bg-[#013763]" : "bg-white text-[#013763] hover:bg-[#013763] hover:text-white border-[#013763] border"} shadow-md`}
        >
          Reopen Tickets
        </Button>
      </div>
      <Card className="shadow-xl mb-8">
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 font-[Inter]">
            <div className="flex flex-col">
              <label
                className="text-[#374151] text-sm font-medium mb-2"
                htmlFor=""
              >
                Search Ticket
              </label>
              <Input
                id=""
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 rounded-md px-4"
                placeholder="Search ticket title or ID"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[#374151] text-sm font-medium mb-2">
                Status
              </label>
              <Select
                value={status}
                onValueChange={setStatus}
                defaultValue="all"
              >
                <SelectTrigger className="w-full" size="lg">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="open">Opened</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col">
              <label className="text-[#374151] text-sm font-medium mb-2">
                Priority
              </label>
              <Select
                value={priority}
                onValueChange={setPriority}
                defaultValue="all"
              >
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
              <label className="text-[#374151] text-sm font-medium mb-2">
                Category
              </label>
              <Select
                value={category}
                onValueChange={setCategory}
                defaultValue="all"
              >
                <SelectTrigger className="w-full" size="lg">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {ticketCategory.data?.data.map((instansiItem: any) => (
                    <SelectItem
                      key={instansiItem.id}
                      value={String(instansiItem.id)}
                      className="h-12"
                    >
                      {instansiItem.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex flex-row gap-4 font-[Inter]">
            <Button
              size="default"
              className="h-10 bg-[#013763]"
              onClick={apply}
            >
              Apply Filter
            </Button>
            <Button
              size="default"
              className="h-10 bg-white border border-[#D1D5DB] text-[#374151]"
              onClick={reset}
            >
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 grid-cols-3">
        <MiniTicketCard
          icon={<Folder />}
          title="Open Tickets"
          value={data?.data?.counts?.open}
          colorVariant="blue"
        />
        <MiniTicketCard
          icon={<Folder />}
          title="Pending Tickets"
          value={data?.data?.counts?.approaching}
          colorVariant="orange"
        />
        <MiniTicketCard
          icon={<Folder />}
          title="In Progress Tickets"
          value={data?.data?.counts?.in_progress}
          colorVariant="green"
        />
      </div>

      <Card className="grid grid-cols-1 lg:grid-cols-2 p-3 gap-3 md:p-6 md:gap-6 font-[Instrument_Sans] mt-6">
        {state != "reopen"
          ? ticket?.data.data.length != 0 &&
            ticket?.data.data.map((ticketItem) => (
              <TicketCard
                id={ticketItem.id}
                code={ticketItem.code}
                title={ticketItem.title}
                description={ticketItem.description}
                location={ticketItem.instansi?.name || "No location"}
                dueDate={moment(ticketItem.deadline_at).format(
                  "DD/MM/YYYY, HH:mm"
                )}
                status={ticketItem.status}
                priority={ticketItem.priority}
                redirectUrl={`/dashboard/admin-opd/ticket-management/${ticketItem.id}`}
              />
            ))
          : reopenTicket?.data.length != 0 &&
            reopenTicket?.data.map((ticketItem) => (
              <TicketCard
                id={ticketItem.ticket?.id!}
                code={ticketItem.ticket?.code!}
                title={ticketItem.ticket?.title!}
                description={ticketItem.ticket?.description!}
                location={ticketItem.ticket?.instansi?.name || "No location"}
                dueDate={moment(ticketItem.ticket?.deadline_at).format(
                  "DD/MM/YYYY, HH:mm"
                )}
                status={ticketItem.ticket?.status!}
                priority={ticketItem.ticket?.priority!}
                redirectUrl={`/dashboard/admin-opd/reopen/${ticketItem?.id!}`}
              />
            ))}
      </Card>

      <Card className="flex flex-row justify-between items-center p-4 mt-6">
        <Select defaultValue="10" onValueChange={handlePerPageChange}>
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
    </div>
  );
};

export default DashboardPage;
