import TicketTable from "~/components/dashboard/user/TicketTable";
import { Badge } from "~/components/ui/badge";
import TicketIcon from "~/components/icons/Ticket";
import TicketCard from "~/components/dashboard/TicketCard";
import { CircleCheck, Clock, Search } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useGetTicket } from "~/hooks/api/ticket/useGetTicket";
import { CustomPagination } from "~/components/CustomPagination";
import { useGetKnowledge } from "~/hooks/api/knowledge/useGetKnowledge";
import moment from "moment";

const DashboardPage = () => {
  const [filter, setFilter] = useState({
    perPage: 4,
    search: "",
    status: "",
    priority: "",
    category: "",
    page: 1,
  });
  const [pages, setPages] = useState({ current: 1, max: 1 });
  const { data: knowledges, isLoading } = useGetKnowledge({
    is_published: 1,
    limit: 3,
  });

  const { data, isPending } = useGetTicket(filter);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    if (!data) return;
    setPages({ current: data?.data.current_page, max: data?.data.last_page });
  }, [data]);

  const handlePageChange = (page: number) => {
    setFilter((prev) => ({ ...prev, page }));
  };
  const handleSearch = () => {
    setFilter((prev) => ({
      ...prev,
      search: searchInput,
      page: 1,
    }));
  };
  return (
    <section className="w-full py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-[Instrument_Sans] text-[#111827] text-4xl font-semibold mb-1">
          Welcome User
        </h1>
        <p className="font-[Instrument_Sans] text-[#4B5563] mb-10">
          Kelola tiket dan akses bantuan dengan mudah
        </p>

        <div className="m-4 flex flex-col w-auto border rounded-md p-4 gap-4 font-[Inter] mb-8">
          <h1 className="font-semibold text-lg text-[#111827]">
            Quick Check Ticket
          </h1>
          <input
            type="text"
            className="p-2 border border-[#D1D5DB] text-center rounded-md"
            placeholder="Enter Ticket Number"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <Button
            onClick={() =>
              setFilter((prev) => ({ ...prev, search: searchInput, page: 1 }))
            }
            className="bg-[#013763] hover:bg-[#013763]/80"
            size={"default"}
          >
            <Search /> Check Status
          </Button>
        </div>

        <div className="grid gap-4 grid-cols-3">
          <TicketCard
            className="bg-gradient-to-r from-[#005BBB] to-[#00C6FF]"
            icon={<TicketIcon className="text-[#0189C8]" />}
            title="New Tickets"
            colorVariant="custom"
            value="173"
          />
          <TicketCard
            className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E]"
            icon={<Clock color="#CA8A04" />}
            title="Pending"
            colorVariant="custom"
            value="173"
          />
          <TicketCard
            className="bg-gradient-to-r from-[#10B981] to-[#06B6D4]"
            icon={<CircleCheck color="#16A34A" />}
            title="Resolved"
            colorVariant="custom"
            value="173"
          />
        </div>
      </div>
      <div className="flex flex-col mt-16 mb-8 mx-auto justify-center max-w-6xl w-full items-center">
        <div className="flex flex-row justify-between items-end w-full mb-4">
          <h1 className="text-[#111827] font-semibold font-[Instrument_Sans] text-4xl">
            Recent Tickets
          </h1>
          <Link
            to="/my-ticket?tab=open"
            className="font-[Inter] font-medium text-[#2563EB]"
          >
            View All My Ticket →
          </Link>
        </div>

        <div className="flex w-full mb-5">
          <TicketTable data={data?.data.data || []} />
        </div>
        <div className="mx-auto">
          {" "}
          <CustomPagination
            currentPage={pages.current}
            onPageChange={handlePageChange}
            totalPages={pages.max}
          />
        </div>
      </div>
      <div className="flex flex-col py-16 mx-auto justify-center max-w-6xl w-full items-center">
        <div className="flex flex-row justify-between items-end w-full mb-4">
          <h1 className="text-[#111827] font-semibold font-[Instrument_Sans] text-4xl">
            Knowledge Base Articles
          </h1>
          <Link
            to={"/knowledge-base"}
            className="font-[Inter] font-medium text-[#2563EB] "
          >
            View All Articles →{" "}
          </Link>
        </div>
        <div className="grid lg:grid-cols-3 gap-4 font-[Instrument_Sans]">
          {knowledges?.data?.map((article: any) => (
            <Link to={`/knowledge-base/${article.id}`}
              key={article.id}
              className="flex flex-col rounded-xl shadow-md"
            >
              <img
                className="aspect-[429/192] rounded-t-xl"
                src={
                  article.image_url ||
                  "https://imgs.search.brave.com/XTW_uJHTL8uE7DHuwDae1zmqOYImRJQoMJzFYWE3FGU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvODIx/NzQyNS9wZXhlbHMt/cGhvdG8tODIxNzQy/NS5qcGVnP2F1dG89/Y29tcHJlc3MmY3M9/dGlueXNyZ2ImZHBy/PTEmdz01MDA"
                }
                alt={article.title || ""}
              />
              <div className="flex flex-col p-6">
                <div className="flex flex-row items-center">
                  <Badge variant={"default"}>
                    {article.category?.name || "General"}
                  </Badge>
                  <span className="ml-2 text-sm font-[Inter] text-[#6B7280]">
                    {moment(article.published_at).format(
                      "DD MMM YYYY [at] HH:mm"
                    )}
                  </span>
                </div>
                <h1 className="mt-2 mb-4 font-semibold text-lg text-[#111827]">
                  {article.title}
                </h1>
                <p className="text-sm font-[Inter] text-[#6B7280]">
                  {article.content}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
