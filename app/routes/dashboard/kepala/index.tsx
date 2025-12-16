import moment from "moment"
import { useEffect, useState } from "react"
import EscalatedFromDivisionChart from "~/components/dashboard/kepala/EscalatedFromDivisionChart"
import SlaBreachCard from "~/components/dashboard/kepala/SlaBreachCard"
import SlaMonitoringChart from "~/components/dashboard/kepala/SlaMonitoringChart"
import StatisticCard from "~/components/dashboard/kepala/StatisticCard"
import TicketTable from "~/components/dashboard/user/TicketTable"
import { Card, CardContent, CardHeader } from "~/components/ui/card"
import { useGetTicketCount } from "~/hooks/api/ticket/useGetTicketCount"

const DashboardPage = () => {
    const [timeAgo, setTimeAgo] = useState("");
    const { data } = useGetTicketCount()

    const countData = data?.data.counts
    const lastSync = data?.data.last_sync

    useEffect(() => {
        if (!lastSync) return;

        // Set pertama kali
        setTimeAgo(moment(lastSync).fromNow());

        // Update tiap 30 detik
        const interval = setInterval(() => {
            setTimeAgo(moment(lastSync).fromNow());
        }, 30000);

        return () => clearInterval(interval);
    }, [lastSync]);

    return (
        <>
            <div className="w-full">
                <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                    Dashboard Overview
                </h1>
                <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
                    Monitor your daily ticket performance and SLA statistics.
                </p>

                {/* STAT CARDS */}
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <StatisticCard
                        icon={
                            <svg className="text-[#E5E7EB]" width="27" height="24" viewBox="0 0 27 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"> <path d="M4.15781 10.4906L0 17.6156V4.5C0 2.84531 1.34531 1.5 3 1.5H8.50781C9.30469 1.5 10.0688 1.81406 10.6313 2.37656L11.8734 3.61875C12.4359 4.18125 13.2 4.49531 13.9969 4.49531H19.5C21.1547 4.49531 22.5 5.84062 22.5 7.49531V8.99531H6.75C5.68125 8.99531 4.69687 9.5625 4.15781 10.4859V10.4906ZM5.45156 11.2453C5.72344 10.7812 6.21562 10.5 6.75 10.5H25.5C26.0391 10.5 26.5312 10.7859 26.7984 11.2547C27.0656 11.7234 27.0656 12.2953 26.7937 12.7594L21.5438 21.7594C21.2766 22.2188 20.7844 22.5 20.25 22.5H1.5C0.960938 22.5 0.46875 22.2141 0.201563 21.7453C-0.065625 21.2766 -0.065625 20.7047 0.20625 20.2406L5.45625 11.2406L5.45156 11.2453Z" fill="white" /> </svg>
                        }
                        title="Incoming Tickets"
                        updatedText={`Updated ${timeAgo}`}
                        value={countData?.open ?? 0}
                        colorVariant="blue"
                    />

                    <StatisticCard
                        icon={
                            <svg className="text-[#E5E7EB]" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g clip-path="url(#clip0_2192_1529)"> <path d="M12 0C15.1826 0 18.2348 1.26428 20.4853 3.51472C22.7357 5.76516 24 8.8174 24 12C24 15.1826 22.7357 18.2348 20.4853 20.4853C18.2348 22.7357 15.1826 24 12 24C8.8174 24 5.76516 22.7357 3.51472 20.4853C1.26428 18.2348 0 15.1826 0 12C0 8.8174 1.26428 5.76516 3.51472 3.51472C5.76516 1.26428 8.8174 0 12 0ZM10.875 5.625V12C10.875 12.375 11.0625 12.7266 11.3766 12.9375L15.8766 15.9375C16.3922 16.2844 17.0906 16.1437 17.4375 15.6234C17.7844 15.1031 17.6437 14.4094 17.1234 14.0625L13.125 11.4V5.625C13.125 5.00156 12.6234 4.5 12 4.5C11.3766 4.5 10.875 5.00156 10.875 5.625Z" fill="white" /> </g> <defs> <clipPath id="clip0_2192_1529"> <path d="M0 0H24V24H0V0Z" fill="white" /> </clipPath> </defs> </svg>
                        }
                        title="In Progress Tickets"
                        updatedText={`Updated ${timeAgo}`}
                        value={countData?.in_progress ?? 0}
                        colorVariant="yellow"
                    />

                    <StatisticCard
                        icon={
                            <svg className="text-[#E5E7EB]" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g clip-path="url(#clip0_2192_1538)"> <path d="M12.0002 1.5C12.6658 1.5 13.2799 1.85156 13.6174 2.42812L23.7424 19.6781C24.0846 20.2594 24.0846 20.9766 23.7518 21.5578C23.419 22.1391 22.7955 22.5 22.1252 22.5H1.87522C1.20491 22.5 0.581473 22.1391 0.24866 21.5578C-0.084152 20.9766 -0.0794645 20.2547 0.258035 19.6781L10.383 2.42812C10.7205 1.85156 11.3346 1.5 12.0002 1.5ZM12.0002 7.5C11.3768 7.5 10.8752 8.00156 10.8752 8.625V13.875C10.8752 14.4984 11.3768 15 12.0002 15C12.6237 15 13.1252 14.4984 13.1252 13.875V8.625C13.1252 8.00156 12.6237 7.5 12.0002 7.5ZM13.5002 18C13.5002 17.6022 13.3422 17.2206 13.0609 16.9393C12.7796 16.658 12.398 16.5 12.0002 16.5C11.6024 16.5 11.2209 16.658 10.9396 16.9393C10.6583 17.2206 10.5002 17.6022 10.5002 18C10.5002 18.3978 10.6583 18.7794 10.9396 19.0607C11.2209 19.342 11.6024 19.5 12.0002 19.5C12.398 19.5 12.7796 19.342 13.0609 19.0607C13.3422 18.7794 13.5002 18.3978 13.5002 18Z" fill="white" /> </g> <defs> <clipPath id="clip0_2192_1538"> <path d="M0 0H24V24H0V0Z" fill="white" /> </clipPath> </defs> </svg>
                        }
                        title="Approaching SLA"
                        updatedText={`Updated ${timeAgo}`}
                        value={countData?.approaching ?? 0}
                        colorVariant="orange"
                    />

                    <StatisticCard
                        icon={
                            <svg className="text-[#E5E7EB]" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <g clip-path="url(#clip0_2192_1547)"> <path d="M12 24C15.1826 24 18.2348 22.7357 20.4853 20.4853C22.7357 18.2348 24 15.1826 24 12C24 8.8174 22.7357 5.76516 20.4853 3.51472C18.2348 1.26428 15.1826 0 12 0C8.8174 0 5.76516 1.26428 3.51472 3.51472C1.26428 5.76516 0 8.8174 0 12C0 15.1826 1.26428 18.2348 3.51472 20.4853C5.76516 22.7357 8.8174 24 12 24ZM17.2969 9.79688L11.2969 15.7969C10.8562 16.2375 10.1438 16.2375 9.70781 15.7969L6.70781 12.7969C6.26719 12.3562 6.26719 11.6438 6.70781 11.2078C7.14844 10.7719 7.86094 10.7672 8.29688 11.2078L10.5 13.4109L15.7031 8.20312C16.1437 7.7625 16.8562 7.7625 17.2922 8.20312C17.7281 8.64375 17.7328 9.35625 17.2922 9.79219L17.2969 9.79688Z" fill="white" /> </g> <defs> <clipPath id="clip0_2192_1547"> <path d="M0 0H24V24H0V0Z" fill="white" /> </clipPath> </defs> </svg>
                        }
                        title="Resolved Tickets"
                        updatedText={`Updated ${timeAgo}`}
                        value={countData?.resolved ?? 0}
                        colorVariant="green"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-[Instrument_Sans]">
                <EscalatedFromDivisionChart />
                <SlaMonitoringChart />
            </div>

            <Card className="mt-6">
                <CardHeader>
                    <div className="flex flex-row justify-between items-end w-full">
                        <h1 className="text-[#1F2937] font-semibold font-[Inter] text-lg">Ticket Escalation</h1>
                        <p className="font-[Inter] text-sm text-[#2563EB] cursor-pointer">View All</p>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="w-full overflow-x-auto">
                        <TicketTable />
                    </div>
                </CardContent>
            </Card>

            <Card className="mt-6 mb-8">
                <CardHeader>
                    <h1 className="text-[#1F2937] font-semibold font-[Inter] text-lg">SLA Breach Alerts</h1>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <SlaBreachCard
                            ticketId="#TK-2024-001"
                            title="Server down"
                            responseTime="5.2 hours"
                            breachTime="+1.2 hours"
                            severity="Critical"
                        />
                        <SlaBreachCard
                            ticketId="#TK-2024-001"
                            title="Server down"
                            responseTime="5.2 hours"
                            breachTime="+1.2 hours"
                            severity="High"
                        />
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

export default DashboardPage
