import { Book, Building, Calendar, ChartBar, CheckCircle, ChevronLeft, ChevronRight, Clock, Home, Inbox, Search, Settings, Ticket, Trophy, Users, Users2 } from "lucide-react"
import Dashboard from "../components/icons/Dashboard"
import TicketIcon from "../components/icons/Ticket"
import SLAIcon from "../components/icons/SLA"
import RequestIcon from "../components/icons/Request"

export const adminOpdNavMenu = [
    {
        title: "Dashboard",
        url: "/dashboard/admin-opd",
        icon: <Dashboard />,
    },
    {
        title: "Tickets",
        url: '/dashboard/admin-opd/ticket-management',
        icon: <Ticket />,
    },
    {
        title: "SLA Monitoring",
        url: "/dashboard/admin-opd/sla-monitoring",
        icon: <SLAIcon />,
    },
    {
        title: "Request for Change",
        url: "/dashboard/admin-opd/rfc",
        icon: <RequestIcon />,
    },
    {
        title: "Technicians",
        url: "/dashboard/admin-opd/technicians",
        icon: <Users2 />,
    },
    {
        title: "Reports",
        url: "/dashboard/admin-opd/reports",
        icon: <Settings />,
    },
    {
        title: "Calendar",
        url: "/dashboard/admin-opd/calendar",
        icon: <Calendar />,
    },
    {
        title: "Knowledge Base",
        url: "/dashboard/admin-opd/knowledge-base",
        icon: <Book />,
    },
    {
        title: "FAQ",
        url: "/dashboard/admin-opd/faq",
        icon: <Settings />,
    },
]

export const teknisiNavMenu = [
    {
        title: "Dashboard",
        url: "/dashboard/teknisi",
        icon: <Dashboard />,
    },
    {
        title: "Tickets",
        url: "/dashboard/teknisi/ticket",
        icon: <Ticket />,
    },
    {
        title: "SLA Monitoring",
        url: "/dashboard/teknisi/sla-monitoring",
        icon: <SLAIcon />,
    },
    {
        title: "Achievement",
        url: "/dashboard/teknisi/achievement",
        icon: <Trophy />,
    },
    {
        title: "Calendar",
        url: "/dashboard/teknisi/calendar",
        icon: <Calendar />,
    },
    {
        title: "Knowledge Base",
        url: "/dashboard/teknisi/knowledge-base",
        icon: <Book />,
    },
]

export const kepalaNavMenu = [
    {
        title: "Dashboard",
        url: "/dashboard/kepala",
        icon: <Dashboard />,
    },
    {
        title: "Tickets Management",
        url: "/dashboard/kepala/ticket-management",
        icon: <Ticket />,
    },
    {
        title: "Approval",
        url: "/dashboard/kepala/approval",
        icon: <CheckCircle />,
    },
    {
        title: "SLA Monitoring",
        url: "/dashboard/kepala/sla-monitoring",
        icon: <SLAIcon />,
    },
    {
        title: "Calendar",
        url: "/dashboard/kepala/calendar",
        icon: <Calendar />,
    },
    {
        title: "Knowledge Base",
        url: "/dashboard/kepala/knowledge-base",
        icon: <Book />,
    },
]

export const adminKotaNavMenu = [
    {
        title: "Dashboard",
        url: "/dashboard/admin-kota",
        icon: <Dashboard />,
    },
    {
        title: "Tickets Management",
        url: "/dashboard/admin-kota/ticket-management",
        icon: <Ticket />,
    },
    {
        title: "OPD Management",
        url: "/dashboard/admin-kota/opd-management",
        icon: <Building />,
    },
    {
        title: "Approval",
        url: "/dashboard/admin-kota/approval",
        icon: <CheckCircle />,
    },
    {
        title: "SLA Monitoring",
        url: "/dashboard/admin-kota/sla-monitoring",
        icon: <Clock />,
    },
    {
        title: "Report",
        url: "/dashboard/admin-kota/report",
        icon: <ChartBar />,
    },
    {
        title: "Calendar",
        url: "/dashboard/admin-kota/calendar",
        icon: <Calendar />,
    },
    {
        title: "Knowledge Base",
        url: "/dashboard/admin-kota/knowledge",
        icon: <Book />,
    },
]