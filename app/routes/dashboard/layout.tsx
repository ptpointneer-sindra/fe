import { Outlet } from "react-router"
import AccessibilityButton from "~/components/layout/AccessibilityButton"
import FooterSection from "~/components/layout/FooterSection"
import NavigationBar from "~/components/layout/NavigationBar"
import { useEffect, useState } from "react"
import { useUserStore } from "~/stores/useUserStore"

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
const HomeLayout = () => {
    const { user, loading, fetchUser } = useUserStore();

    // Fetch user ketika SPA
    useEffect(() => {
        if (loading) {
            fetchUser();
        }
    }, []);
    const userType = (user ? 'user' : 'guest')
    // const userType = (loaderData.user ? 'user' : 'guest')
    return (
        <>
            <NavigationBar userType={userType} />
            <Outlet />
            <FooterSection />
            <AccessibilityButton />
        </>
    )
}

export default HomeLayout