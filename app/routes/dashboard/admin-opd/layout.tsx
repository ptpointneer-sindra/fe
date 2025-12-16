import { Outlet, useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { SidebarProvider } from "~/components/ui/sidebar"
import DashboardSidebar from "~/components/layout/DashboardSidebar"
import { useUserStore } from "~/stores/useUserStore"
import DashboardNavbar from "~/components/layout/DashboardNavbar"
import DashboardFooter from "~/components/dashboard/DashboardFooter"

// export const loader = async ({ request }: Route.LoaderArgs) => {
//     const cookie = request.headers.get("cookie");

//     const res = await serverClient.get("/api/me", {
//         headers: {
//             Cookie: cookie,
//         },
//     }).catch((err) => {
//         return null;
//     });

//     console.log(res?.data)

//     return { user: res?.data };
// }

// const HomeLayout = ({ loaderData }: Route.ComponentProps) => {
const Layout = () => {
    const [collapsed, setCollapsed] = useState(true)
    const { user, loading, fetchUser } = useUserStore();
    const navigate = useNavigate()

    useEffect(() => {
        if (loading) {
            fetchUser();
        }

        if (!user && !loading) {
            navigate('/auth/login')
        }
    }, [user, loading]);

    return (
        <>
            <SidebarProvider>
                <div className="flex flex-col w-full bg-[#F9FAFB]">
                    <DashboardNavbar collapsed={collapsed} setCollapsed={setCollapsed} />
                    <div className="w-full flex flex-row">
                        <DashboardSidebar type="admin-opd" collapsed={collapsed} />
                        <main className="w-full space-y-4">
                            <div className="p-4 flex-1">
                                <Outlet />
                            </div>
                            <DashboardFooter />
                        </main>
                    </div>
                </div>
            </SidebarProvider>
        </>
    )
}

export default Layout