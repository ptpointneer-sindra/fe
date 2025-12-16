import PageHeaderSection from "~/components/layout/PageHeaderSection";
import type { Route } from "./+types";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import {
  Search,
  Folder,
  Clock,
  CheckCircle,
  MapPin,
  Calendar,
  CircleCheck,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import TicketCard from "~/components/dashboard/TicketCard";
import TicketIcon from "~/components/icons/Ticket";
import { useSearchParams } from "react-router";
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket";
import { useEffect, useState } from "react";
import { CustomPagination } from "~/components/CustomPagination";
import UserTicketCard from "~/components/dashboard/user/UserTicketCard";
import { useGetReopen } from "~/hooks/api/reopen/useGetReopen";

const getBadgeVariant = (variant: string) => {
  switch (variant) {
    case "critical":
      return "bg-red-100 text-red-800";
    case "high":
      return "bg-[#FEE2E2] text-[#B91C1C]";
    case "medium":
      return "bg-[#FEF9C3] text-[#A16207]";
    case "low":
      return "bg-[#DCFCE7] text-[#15803D]";
    case "pending":
      return "bg-[#DBEAFE] text-[#1D4ED8] border-yellow-200 hover:bg-yellow-100";
    case "in_progress":
      return "bg-[#FEF9C3] text-[#A16207] border-blue-200 hover:bg-blue-100";
    case "closed":
      return "bg-[#CF3030] text-white";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-100";
  }
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SINDRA - Privacy Policy" },
    {
      name: "description",
      content: "Servide Incident and Digital Response Application",
    },
  ];
}

const OpenTicketPage = () => {
  const [search, setSearch] = useSearchParams();
  const [pages, setPages] = useState({ current: 0, max: 0 });
  const tab = search.get("tab") || "open";
  const [status, setStatus] = useState(tab);
  const [filter, setFilter] = useState({
    perPage: 4,
    search: "",
    status: status,
    priority: "",
    category: "",
    page: 1,
  });
  const { data, isPending } = useGetTicket(filter);
  const { data: reopenData, isPending: rePending } = useGetReopen();

  useEffect(() => {
    setFilter((prev) => ({
      ...prev,
      status: tab == "open" ? "active" : "closed",
      page: 1,
    }));
  }, [tab]);

  useEffect(() => {
    if (!data) return;

    setPages({ current: data?.data.current_page, max: data?.data.last_page });
  }, [data]);

  const handleTabChange = (value: string) => {
    setSearch({ tab: value }); // update URL → ?tab=open
  };

  const handlePageChange = (page: number) => {
    setFilter((prev) => ({
      ...prev,
      page,
    }));
  };

  const handleFilterChange = (field: string, value: any) => {
    setFilter((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <>
      <PageHeaderSection
        title="OPEN TICKET"
        subtitle="Displays your submitted tickets that are still being processed"
      />
      <div className="max-w-6xl mx-auto p-4 sm:p-6 min-h-screen">
        <Tabs
          defaultValue={tab}
          className="w-full"
          onValueChange={handleTabChange}
        >
          <TabsList className="grid w-full grid-cols-3 gap-8 mb-4 h-14 p-0 font-[Instrument_Sans] bg-white">
            <TabsTrigger
              value="open"
              className="text-lg h-full rounded-md border-[#013763] data-[state=active]:bg-[#013763] data-[state=active]:text-white text-[#013763]"
            >
              Open Tickets
            </TabsTrigger>
            <TabsTrigger
              value="closed"
              className="text-lg h-full rounded-md border-[#013763] data-[state=active]:bg-[#013763] data-[state=active]:text-white text-[#013763]"
            >
              Closed Tickets
            </TabsTrigger>
            <TabsTrigger
              value="reopen"
              className="text-lg h-full rounded-md border-[#013763] data-[state=active]:bg-[#013763] data-[state=active]:text-white text-[#013763]"
            >
              Reopen Tickets
            </TabsTrigger>
          </TabsList>

          <header className="flex w-full items-center gap-2 mb-4">
            <Input
              placeholder="Search Ticket Number..."
              className="text-base flex-grow h-12 rounded-2xl px-6 has-[>svg]:px-4"
            />
            <Button
              size="lg"
              className="bg-[#013763] hover:bg-[#013763]/80 rounded-2xl"
            >
              <Search className="mr- " /> Search
            </Button>
          </header>
          <div className="grid gap-4 grid-cols-3 mt-8">
            <TicketCard
              className="bg-gradient-to-r from-[#005BBB] to-[#00C6FF]"
              icon={<TicketIcon className="text-[#0189C8]" />}
              title="New Tickets"
              colorVariant="custom"
              value={data?.data?.summary?.active_count}
            />
            <TicketCard
              className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E]"
              icon={<Clock color="#CA8A04" />}
              title="Pending"
              colorVariant="custom"
              value={data?.data?.summary?.resolved_count}
            />
            <TicketCard
              className="bg-gradient-to-r from-[#10B981] to-[#06B6D4]"
              icon={<CircleCheck color="#16A34A" />}
              title="Resolved"
              colorVariant="custom"
              value={data?.data?.summary?.waiting_count}
            />
          </div>

          <TabsContent value="open" className="mt-6">
            {/* 4. Daftar Tiket */}
            <div className="space-y-4 font-[Instrument_Sans]">
              {isPending && (
                <>
                  <UserTicketCard.Skeleton />
                  <UserTicketCard.Skeleton />
                </>
              )}
              {data &&
                data?.data.data.length != 0 &&
                data?.data.data.map((ticket: any) => (
                  <UserTicketCard
                    ticket={ticket}
                    getBadgeVariant={getBadgeVariant}
                  />
                ))}
            </div>

            {/* 5. Filter & Pagination */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Select
                  value={filter.priority}
                  onValueChange={(v) => handleFilterChange("priority", v)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority"> Priority</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={String(filter.perPage)}
                  onValueChange={(v) =>
                    handleFilterChange("perPage", Number(v))
                  }
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue
                      placeholder={`Show: ${filter.perPage} tickets`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4">Show: 4 tickets</SelectItem>
                    <SelectItem value="10">Show: 10 tickets</SelectItem>
                    <SelectItem value="20">Show: 20 tickets</SelectItem>
                    <SelectItem value="50">Show: 50 tickets</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <CustomPagination
                currentPage={pages.current}
                onPageChange={handlePageChange}
                totalPages={pages.max}
              />
            </div>
          </TabsContent>

          <TabsContent value="reopen" className="mt-6">
            <div className="space-y-4 font-[Instrument_Sans]">
              {rePending && (
                <>
                  <UserTicketCard.Skeleton />
                  <UserTicketCard.Skeleton />
                </>
              )}
              {reopenData &&
                reopenData.data.length != 0 &&
                reopenData?.data.map((ticket) => (
                  <UserTicketCard
                    ticket={ticket.ticket!}
                    getBadgeVariant={getBadgeVariant}
                  />
                ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Select
                  value={filter.priority}
                  onValueChange={(v) => handleFilterChange("priority", v)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority"> Priority</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={String(filter.perPage)}
                  onValueChange={(v) =>
                    handleFilterChange("perPage", Number(v))
                  }
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue
                      placeholder={`Show: ${filter.perPage} tickets`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4">Show: 4 tickets</SelectItem>
                    <SelectItem value="10">Show: 10 tickets</SelectItem>
                    <SelectItem value="20">Show: 20 tickets</SelectItem>
                    <SelectItem value="50">Show: 50 tickets</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <CustomPagination
                currentPage={pages.current}
                onPageChange={handlePageChange}
                totalPages={pages.max}
              />
            </div>
          </TabsContent>

          <TabsContent value="closed" className="mt-6">
            {/* 4. Daftar Tiket */}
            <div className="space-y-4 font-[Instrument_Sans]">
              {isPending && (
                <>
                  <UserTicketCard.Skeleton />
                  <UserTicketCard.Skeleton />
                </>
              )}
              {data &&
                data?.data.data.length != 0 &&
                data?.data.data.map((ticket: any) => (
                  <UserTicketCard
                    ticket={ticket}
                    getBadgeVariant={getBadgeVariant}
                  />
                ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Select
                  value={filter.priority}
                  onValueChange={(v) => handleFilterChange("priority", v)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority"> Priority</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={String(filter.perPage)}
                  onValueChange={(v) =>
                    handleFilterChange("perPage", Number(v))
                  }
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue
                      placeholder={`Show: ${filter.perPage} tickets`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4">Show: 4 tickets</SelectItem>
                    <SelectItem value="10">Show: 10 tickets</SelectItem>
                    <SelectItem value="20">Show: 20 tickets</SelectItem>
                    <SelectItem value="50">Show: 50 tickets</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <CustomPagination
                currentPage={pages.current}
                onPageChange={handlePageChange}
                totalPages={pages.max}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default OpenTicketPage;
