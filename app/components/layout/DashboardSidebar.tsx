import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "~/components/ui/sidebar"
import { Link } from "react-router"
import { adminKotaNavMenu, adminOpdNavMenu, kepalaNavMenu, teknisiNavMenu } from "~/config/dashboard-menu.config"

const DashboardSidebar = ({ type, collapsed }: { type: 'admin-opd' | 'kepala' | 'teknisi' | 'admin-kota', collapsed: boolean }) => {
    const items = {
        'admin-opd': adminOpdNavMenu,
        teknisi: teknisiNavMenu,
        kepala: kepalaNavMenu,
        'admin-kota': adminKotaNavMenu
    }

    const display = {
        'admin-opd': 'Admin OPD',
        teknisi: 'Teknisi',
        kepala: 'Kepala Seksi & Bidang',
        'admin-kota': 'Admin Kota',
    }

    return (
        <Sidebar
            className={`transition-all duration-300 top-20 ${collapsed ? "w-16" : "w-64"
                } bg-gradient-to-b from-[#0189C8] to-[#2BB9A7] text-white font-[Instrument_Sans]`}
        >
            <SidebarHeader className="bg-[#0189C8] p-6 text-white border-b">
                {!collapsed && (
                    <>
                        <h1 className="text-xl/6 font-semibold font-[Instrument_Sans]">{display[type]}</h1>
                        <h3 className="text-sm/4 font-[Instrument_Sans]">Management System</h3>
                    </>
                )}

            </SidebarHeader>
            <SidebarContent className="bg-gradient-to-b from-[#0189C8] to-[#2BB9A7] text-white font-[Instrument_Sans]">
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items[type].map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton className="px-4 h-12 hover:bg-[#0C6D9A] transition-all hover:text-white rounded-md" asChild>
                                        <Link to={item.url}>
                                            {item.icon}
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}

export default DashboardSidebar