import RecentTicketTable from "~/components/dashboard/admin-opd/RecentTicketTable";
import SlaMonitoringChart from "~/components/dashboard/admin-opd/SlaMonitoringChart";
import StatisticCard from "~/components/dashboard/admin-opd/StatisticCard";
import { ChartPieLabel } from "~/components/dashboard/admin-opd/StatusDistributionCard";
import TechnicianStatusCard from "~/components/dashboard/admin-opd/TechnicianStatusCard";
import TicketTrendCard from "~/components/dashboard/admin-opd/TicketTrendCard";
import CheckSolid from "~/components/icons/CheckSolid";
import ClockSolid from "~/components/icons/ClockSolid";
import TicketIcon from "~/components/icons/Ticket";
import { useGetTicketCount } from "~/hooks/api/ticket/useGetTicketCount";

const DashboardPage = () => {
  const { data, isLoading, isError } = useGetTicketCount();

  return (
    <div className="w-full">
      <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
        Dashboard Overview
      </h1>
      <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
        Monitor your daily ticket performance and SLA statistics.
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

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 mt-8 mb-8">
        <SlaMonitoringChart />
        <TechnicianStatusCard />
      </div>

      <RecentTicketTable />
    </div>
  );
};

export default DashboardPage;
