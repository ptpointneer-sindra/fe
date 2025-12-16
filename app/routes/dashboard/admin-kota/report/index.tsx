import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "~/components/ui/pagination";
import {
  Users,
  UserCheck,
  Clock,
  Plus,
  Edit,
  Eye,
  Trash2,
  TicketIcon,
} from "lucide-react";
import { useGetTeknisi } from "~/hooks/api/teknisi/useGetTeknisi";
import { useGetTeknisiCount } from "~/hooks/api/teknisi/useGetTeknisiCount";
import StatisticCard from "~/components/dashboard/admin-opd/StatisticCard";
import ClockSolid from "~/components/icons/ClockSolid";
import CheckSolid from "~/components/icons/CheckSolid";
import { useGetReopen } from "~/hooks/api/reopen/useGetReopen";
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useGetTicketCategory } from "~/hooks/api/ticket/useGetTicketCategory";
import { CustomPagination } from "~/components/CustomPagination";
import { useExportTicketExcel } from "~/hooks/api/ticket/useExportTicketExcel";
import { useGetTicketReportCount } from "~/hooks/api/ticket/useGetTicketReportCount";

export default function TechniciansManagement() {
  const ticketCategory = useGetTicketCategory();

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
  const exportMutation = useExportTicketExcel(filter);
  const data = useGetTicketReportCount();
  console.log("ticket report", data?.data);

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

  const statusColor: Record<string, string> = {
    "in-progress": "bg-blue-100 text-blue-700",
    pending: "bg-yellow-100 text-yellow-700",
    opened: "bg-gray-100 text-gray-700",
    resolved: "bg-green-100 text-green-700",
    closed: "bg-neutral-200 text-neutral-600",
  };

  const priorityColor: Record<string, string> = {
    low: "bg-[#DCFCE7] text-[#166534]",
    medium: "bg-[#FEF9C3] text-[#854D0E]",
    high: "bg-[#FEE2E2] text-[#991B1B]",
    critical: "bg-red-200 text-red-800",
  };
  return (
    <>
      <div className="flex flex-col gap-6 font-[Instrument_Sans]">
        {/* Top Stats */}
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 xl:grid-cols-5">
          <StatisticCard
            icon={<TicketIcon />}
            title="Total Tickets"
            difference="+12% from yesterday"
            value={data?.data?.data?.all}
            colorVariant="blue"
          />

          <StatisticCard
            icon={<ClockSolid />}
            title="Resolved Tickets"
            difference="-5% from yesterday"
            value={data?.data?.data?.resolved}
            colorVariant="orange"
          />

          <StatisticCard
            icon={<CheckSolid />}
            title="Overdue Tickets"
            difference="+18% from yesterday"
            value={data?.data?.data?.overdue}
            colorVariant="red"
          />

          <StatisticCard
            icon={<ClockSolid />}
            title="SLA Compliance"
            difference="+18% from yesterday"
            value={`${data?.data?.data?.compliance}`}
            colorVariant="green"
          />

          <StatisticCard
            icon={<TicketIcon />}
            title="Avg Resolution"
            difference="+18% from yesterday"
            value={`${data?.data?.data?.averageResolutionPercent}%`}
            colorVariant="purple"
          />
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
              </Button>{" "}
              <Button
                onClick={() =>
                  exportMutation.mutateAsync(filter).then((res) => {
                    const url = window.URL.createObjectURL(new Blob([res]));
                    const link = document.createElement("a");
                    link.href = url;
                    link.setAttribute("download", "ticket.xlsx");
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                  })
                }
              >
                Export Excel
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Ticket Report</CardTitle>
            {/* <Button className="flex items-center gap-2">
              <Plus size={18} /> Add Technicians
            </Button> */}
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  {/* <TableHead>Technician</TableHead>
                  <TableHead>Resolution Time</TableHead>
                  <TableHead>SLA Result</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {ticket?.data?.data?.map((t: any) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.code}</TableCell>

                    <TableCell>{t.title}</TableCell>

                    <TableCell>
                      <Badge
                        className={`${statusColor[t.status]} px-3 py-1 rounded-xl text-sm font-medium`}
                      >
                        {t.status
                          .split("-")
                          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                          .join(" ")}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      {" "}
                      <Badge
                        className={`${priorityColor[t.priority]} px-3 py-1 rounded-xl text-sm font-medium`}
                      >
                        {t.priority.charAt(0).toUpperCase() +
                          t.priority.slice(1)}
                      </Badge>
                    </TableCell>

                    {/* <TableCell>
                      <div className="flex gap-2 text-gray-600">
                        <Eye
                          className="cursor-pointer hover:text-blue-600"
                          size={18}
                        />

                      </div>
                    </TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>{" "}
        <div className="mt-4 flex justify-center">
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
      </div>
    </>
  );
}
