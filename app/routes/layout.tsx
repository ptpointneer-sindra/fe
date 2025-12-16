import { Outlet, useLocation, useNavigate } from "react-router";
import AccessibilityButton from "~/components/layout/AccessibilityButton";
import FooterSection from "~/components/layout/FooterSection";
import NavigationBar from "~/components/layout/NavigationBar";
import { useEffect, useState } from "react";
import { useUserStore } from "~/stores/useUserStore";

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
  const location = useLocation();
  const { user, loading, fetchUser } = useUserStore();
  const navigate = useNavigate();
  let userType = user?.role;

  useEffect(() => {
    if (loading) {
      fetchUser();
    }
  }, []);

  useEffect(() => {
    if (!loading && user) {
      if (location.pathname.startsWith("/profile")) return;
      if (user.role !== "user") {
        switch (user.role) {
          case "teknisi":
            navigate("/dashboard/teknisi");
            break;
          case "admin-bidang":
          case "admin-seksi":
            navigate("/dashboard/kepala");
            break;
          case "admin-kota":
            navigate("/dashboard/admin-kota");
            break;
          case "admin-opd":
            navigate("/dashboard/admin-opd");
            break;
        }
      }
    }
  }, [loading, user]);

  if (!user) {
    // @ts-ignore
    userType = "guest";
  }

  return (
    <>
      <NavigationBar userType={userType!} />
      <Outlet />
      <FooterSection />
      <AccessibilityButton />
    </>
  );
};

export default HomeLayout;
