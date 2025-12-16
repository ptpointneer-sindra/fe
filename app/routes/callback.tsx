import { useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "~/components/ui/card";
import { Loader2 } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
import { useUserStore } from "~/stores/useUserStore";
import { client } from "~/lib/api/client";

export default function SsoCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const setLoading = useUserStore((s) => s.loading);
  const fetchUser = useUserStore((s) => s.fetchUser);

  useEffect(() => {
    const handleToken = async () => {
      const urlToken = searchParams.get("token");
      const storedToken = localStorage.getItem("token");

      const finalToken = urlToken || storedToken;

      if (!finalToken) {
        navigate("/auth/login");
        return;
      }

      try {
        localStorage.setItem("token", finalToken);
        client.defaults.headers.common["Authorization"] =
          `Bearer ${finalToken}`;
        await fetchUser();
        navigate("/");
      } catch (err) {
        console.error(err);
        localStorage.removeItem("token");
        navigate("/auth/login");
      }
    };

    handleToken();
  }, [searchParams, navigate, fetchUser]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-6 rounded-2xl shadow-xl border border-gray-200 bg-white">
        <CardHeader>
          <CardTitle className="text-center text-xl font-semibold text-gray-800">
            Mengautentikasi Akun...
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 py-6">
          <Loader2 className="animate-spin w-10 h-10 text-primary" />
          <p className="text-gray-600 text-center text-sm">
            Mohon tunggu sebentar, sistem sedang memverifikasi token SSO Anda.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
