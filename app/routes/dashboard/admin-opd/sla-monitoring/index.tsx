import ActiveTicketTable from "~/components/dashboard/admin-opd/ActiveTicketTable";
import RecentTicketTable from "~/components/dashboard/admin-opd/RecentTicketTable";
import ResolutionTrendCard from "~/components/dashboard/admin-opd/ResolutionTrendCard";
import { SLAComplianceChart } from "~/components/dashboard/admin-opd/SLAComplianceChart";
import SlaMonitoringChart from "~/components/dashboard/admin-opd/SlaMonitoringChart";
import SLASummaryCard from "~/components/dashboard/admin-opd/SLASummaryCard";
import TechnicianStatusCard from "~/components/dashboard/admin-opd/TechnicianStatusCard";
import Calendar from "~/components/dashboard/kepala/Calendar";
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
import { useGrafikSlaCompliance } from "~/hooks/api/grafik/useGrafikSlaCompliance";
import { useGrafikSlaResolution } from "~/hooks/api/grafik/useGrafikSlaResolution";

const SLAMonitoringPage = () => {

  return (
    <>
      <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
        SLA Monitoring
      </h1>
      <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
        Track ticket deadlines and ensure timely service delivery
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <SLASummaryCard
          value="1,247"
          title="Total Tickets in SLA"
          colorVariant="blue"
          icon={<TicketIcon />}
        />
        <SLASummaryCard
          value="89"
          title="Near SLA Breach"
          colorVariant="yellow"
          icon={<TicketIcon />}
        />
        <SLASummaryCard
          value="34"
          title="SLA Breached"
          colorVariant="red"
          icon={<TicketIcon />}
        />
        <SLASummaryCard
          value="97.5%"
          title="SLA Compliance Rate"
          colorVariant="green"
          icon={<TicketIcon />}
        />
      </div>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 mt-8 mb-8">
        <SLAComplianceChart />
        <ResolutionTrendCard />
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
                className="h-12 rounded-md px-4"
                placeholder="Search ticket title or ID"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[#374151] text-sm font-medium mb-2">
                Status
              </label>
              <Select defaultValue="all">
                <SelectTrigger className="w-full" size="lg">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col">
              <label className="text-[#374151] text-sm font-medium mb-2">
                Priority
              </label>
              <Select defaultValue="all">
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
              <Select defaultValue="all">
                <SelectTrigger className="w-full" size="lg">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="network-issues">Network Issues</SelectItem>
                  <SelectItem value="hardware">Hardware</SelectItem>
                  <SelectItem value="software">Software</SelectItem>
                  <SelectItem value="security-incidents">
                    Security Incidents
                  </SelectItem>
                  <SelectItem value="account-profile">
                    Account & Profile
                  </SelectItem>
                  <SelectItem value="others">Others</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex flex-row gap-4 font-[Inter]">
            <Button size="default" className="h-10 bg-[#013763]">
              Apply Filter
            </Button>
            <Button
              size="default"
              className="h-10 bg-white border border-[#D1D5DB] text-[#374151]"
            >
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <ActiveTicketTable page={1} />
    </>
  );
};

export default SLAMonitoringPage;
