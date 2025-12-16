import ActiveTicketTable from "~/components/dashboard/admin-opd/ActiveTicketTable"
import RecentTicketTable from "~/components/dashboard/admin-opd/RecentTicketTable"
import ResolutionTrendCard from "~/components/dashboard/admin-opd/ResolutionTrendCard"
import { SLAComplianceChart } from "~/components/dashboard/admin-opd/SLAComplianceChart"
import SlaMonitoringChart from "~/components/dashboard/admin-opd/SlaMonitoringChart"
import SLASummaryCard from "~/components/dashboard/admin-opd/SLASummaryCard"
import TechnicianStatusCard from "~/components/dashboard/admin-opd/TechnicianStatusCard"
import Calendar from "~/components/dashboard/kepala/Calendar"
import TicketIcon from "~/components/icons/Ticket"
import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { useGetTicketReportCount } from "~/hooks/api/ticket/useGetTicketReportCount"

const SLAMonitoringPage = () => {
    const {data} = useGetTicketReportCount()
    return (
        <>
            <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                SLA Monitoring
            </h1>
            <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
                Track ticket deadlines and ensure timely service delivery
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <SLASummaryCard value={data?.data?.all} title="Total Tickets in SLA" colorVariant="blue" icon={<TicketIcon />} />
                <SLASummaryCard value="9" title="Near SLA Breach" colorVariant="yellow" icon={<TicketIcon />} />
                <SLASummaryCard value={data?.data?.overdue} title="SLA Breached" colorVariant="red" icon={<TicketIcon />} />
                <SLASummaryCard value={data?.data?.averageResolutionPercent + "%"} title="SLA Compliance Rate" colorVariant="green" icon={<TicketIcon />} />
            </div>
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 mt-8 mb-8">
                <SLAComplianceChart />
                <ResolutionTrendCard />
            </div>

            <ActiveTicketTable page={1} />
        </>
    )
}

export default SLAMonitoringPage