import ActiveTicketTable from "~/components/dashboard/admin-opd/ActiveTicketTable"
import ResolutionTrendCard from "~/components/dashboard/admin-opd/ResolutionTrendCard"
import { SLAComplianceChart } from "~/components/dashboard/admin-opd/SLAComplianceChart"
import SLASummaryCard from "~/components/dashboard/admin-opd/SLASummaryCard"
import { ChartPieLabel } from "~/components/dashboard/admin-opd/StatusDistributionCard"
import TicketIcon from "~/components/icons/Ticket"

const DashboardPage = () => {
    return (
        <div className="w-full">
            <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                SLA Monitoring
            </h1>
            <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
                Track ticket deadlines and ensure timely service delivery
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <SLASummaryCard value="9" title="Total Tickets" colorVariant="blue" icon={<TicketIcon />} />
                <SLASummaryCard value="9" title="In Progress" colorVariant="yellow" icon={<TicketIcon />} />
                <SLASummaryCard value="9" title="Completed" colorVariant="green" icon={<TicketIcon />} />
                <SLASummaryCard value="9" title="Avg Response Time" colorVariant="blue" icon={<TicketIcon />} />
            </div>
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 mt-8 mb-8">
                <ChartPieLabel />
                <SLAComplianceChart />
            </div>

            <ActiveTicketTable page={1} />
        </div>
    )
}

export default DashboardPage