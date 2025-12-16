import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { useLogin } from "~/hooks/api/auth/useLogin";
import { Button } from "~/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "~/components/ui/form";
import type { Route } from "./+types/login";
import { useUserStore } from "~/stores/useUserStore";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "SINDRA | Login" },
    { name: "description", content: "Servide Incident and Digital Response Application" },
  ];
}

const GoogleIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8
      c-6.627,0-12-5.373-12-12s5.373-12,12-12
      c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657
      C34.046,6.053,29.268,4,24,4
      C12.955,4,4,12.955,4,24s8.955,20,20,20
      s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819
      C14.655,15.108,18.961,12,24,12
      c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657
      C34.046,6.053,29.268,4,24,4
      C16.318,4,9.656,8.337,6.306,14.691z" />
    <path fill="#4CAF50" d="M24,44
      c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238
      C29.211,35.091,26.715,36,24,36
      c-5.223,0-9.657-3.344-11.303-7.962l-6.571,4.819
      C9.656,39.663,16.318,44,24,44z" />
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303
      c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238
      C39.901,35.636,44,30.138,44,24
      C44,22.659,43.862,21.35,43.611,20.083z" />
  </svg>
);

// Logo
const SindraLogo = () => (
  <div className="flex flex-col items-center">
    <img className="w-md" src="/logopartfull.png" alt="" />
  </div>
);

export default function LoginPage() {
  const { mutate: login, isPending } = useLogin();
  const { fetchUser } = useUserStore()
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    login(values, {
      onSuccess: () => {
        navigate("/");
        fetchUser();
      },
    });
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 md:grid-cols-2 font-[Instrument_Sans]">
      {/* Left Side */}
      <div className="hidden md:flex flex-col items-center justify-center bg-white p-12 text-center">
        <div className="max-w-xl flex-1">
          <SindraLogo />
          <p className="mt-6 text-accent">
            Users can register using a personal email address. Make sure all information is accurate and up to date, as it will be used for verification and service access.
          </p>
        </div>
        <div className="absolute bottom-8">
          <p className="text-sm text-accent">Service Incident and Digital Response Application</p>
          <p className="text-sm text-accent mt-1">2025</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center p-8 bg-secondary text-white">
        <div className="w-full max-w-lg space-y-4">
          <div className="mb-16">
            <h1 className="text-3xl font-semibold text-center">Login Account</h1>
            <p className="mt-2 text-white text-center">
              Please log in to access your account and continue to your dashboard
            </p>
          </div>

          {/* Tabs */}
          <div className="flex bg-white p-1 rounded-lg space-x-2">
            <button className="flex-1 py-2 px-4 bg-primary text-white rounded-md text-sm font-semibold">
              Login
            </button>
            <Link
              to="/auth/register"
              className="text-center flex-1 py-2 px-4 cursor-pointer text-accent rounded-md text-sm font-semibold hover:bg-primary hover:text-white transition"
            >
              Create Account
            </Link>
          </div>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-white">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <input
                        type="email"
                        placeholder="Enter Your Email"
                        className="w-full px-4 py-3 bg-white border text-accent rounded-2xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <input
                        type="password"
                        placeholder="Enter Your Password"
                        className="w-full px-4 py-3 bg-white border text-accent rounded-2xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="text-right">
                <Link to="/auth/reset-password" className="text-sm text-white hover:text-primary hover:underline">
                  Forgot Password
                </Link>
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold transition"
              >
                {isPending ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Form>

          {/* Divider */}
          <div className="flex items-center">
            <div className="flex-grow h-px bg-slate-700"></div>
            <span className="mx-4 text-sm text-gray-500">OR</span>
            <div className="flex-grow h-px bg-slate-700"></div>
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white text-slate-800 rounded-md font-semibold hover:bg-gray-200 transition"
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}
