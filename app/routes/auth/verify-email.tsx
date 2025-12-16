import { Info } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { InputOTP, InputOTPGroup } from "~/components/ui/input-otp";
import { useCheckOtpPassword } from "~/hooks/api/auth/useCheckOtpPassword";
import { useVerifyOtp } from "~/hooks/api/auth/useVerifyOtp";
import { cn } from "~/lib/utils";
import { useAuthStore } from "~/stores/useAuthStore";
import type { Route } from "./+types/verify-email";

const SindraLogo = () => (
    <div className="flex flex-col items-center">
        <img className="w-md" src="/2fa.jpg" alt="" />
    </div>
);

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "SINDRA | Verify Email" },
    { name: "description", content: "Servide Incident and Digital Response Application" },
  ];
}

export default function ResetPasswordPage() {
    const { registerData, isOtpActive, clearRegisterData } = useAuthStore()
    const { mutate: verifyOtp, isPending } = useVerifyOtp()
    const [isVerified, setIsVerified] = useState(false);
    const navigate = useNavigate()

    const [otp, setOtp] = useState("")
    const [otpExpire, setOtpExpire] = useState<number | null>(null)
    const [remaining, setRemaining] = useState<number | null>(null)

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    useEffect(() => {
        if (!registerData) {
            navigate('/auth/register')
            return
        }
        setOtpExpire(new Date(registerData.otp_expires_at).getTime())
    }, [registerData])

    useEffect(() => {
        if (!otpExpire || isVerified) return;
        const interval = setInterval(() => {
            const now = Date.now();
            const diff = Math.max(0, Math.floor((otpExpire - now) / 1000));
            setRemaining(diff);

            if (!isOtpActive()) {
                clearRegisterData();
                navigate('/auth/register');
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [otpExpire, isVerified]);

    const handleResend = () => {
        console.log("Mengirim ulang kode...");
    };

    const handleSend = () => {
        if (!registerData) {
            navigate('/auth/register');
            return;
        }

        verifyOtp(
            { email: registerData.email, otp },
            {
                onSuccess: () => {
                    setIsVerified(true);
                    clearRegisterData();
                    navigate('/auth/login');
                },
            }
        );
    };

    return (
        <div className="min-h-screen w-full grid grid-cols-1 md:grid-cols-2 font-[Instrument_Sans]">
            <div className="hidden md:flex flex-col items-center justify-center bg-white p-12 text-center">
                <div className="max-w-2xl flex-1">
                    <SindraLogo />
                    <p className="mt-6 text-accent">
                        Users can create an account using personal email address. Please ensure that all information
                        entered during registration is accurate and up-to-date, as it will be used for account verification,
                        communication, and service access within the platform.
                    </p>
                </div>
                <div className="absolute bottom-8">
                    <p className="text-sm text-accent">Service Incident and Digital Response Application</p>
                    <p className="text-sm text-accent mt-1">2025</p>
                </div>
            </div>

            <div className="flex items-center justify-center p-8 bg-[#013763] text-white font-[Instrument_Sans]">
                <div className="flex flex-col w-full max-w-lg space-y-4 items-center">
                    <div className="flex flex-col justify-center items-center">
                        <img className="w-24" src="/logo.png" alt="" />
                        <h1 className="text-white font-[Arimo] font-bold tracking-wide text-xl">SINDRA</h1>
                    </div>
                    <h1 className="text-3xl font-semibold text-center tracking-wide">Check Your Email</h1>
                    <p className=" text-white text-center text-lg tracking-wide">
                        We have send all required instructions details to your mail.
                    </p>
                    <p className=" text-white text-center tracking-wide mb-8">
                        Please check your inbox and enter the 6-digit code below
                    </p>
                    <h1 className="text-3xl font-semibold text-white">
                        Verification Code
                    </h1>

                    <InputOTP
                        maxLength={6}
                        value={otp}
                        onChange={(value) => setOtp(value)}
                        render={({ slots }) => (
                            <InputOTPGroup className="gap-2">
                                {slots.map((slot, index) => (
                                    <div
                                        key={index}
                                        className={cn(
                                            "relative flex h-18 w-18 items-center justify-center",
                                            "rounded-lg border border-white/20 bg-white/10 text-2xl text-white",
                                            "transition-all",
                                            slot.isActive && "z-10 ring-2 ring-white/50 ring-offset-sky-950"
                                        )}
                                    >
                                        {slot.char}
                                        {slot.hasFakeCaret && (
                                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                                <div className="h-6 w-px animate-caret-blink bg-white" />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </InputOTPGroup>
                        )}
                    />

                    <div className="text-center text-sky-200">
                        <p>Code Expires in {formatTime(remaining!)}</p>
                    </div>

                    <Button
                        className="w-full max-w-xs bg-white text-sky-950 font-bold hover:bg-gray-200"
                        disabled={otp.length < 6 || remaining === 0 || isPending}
                        onClick={handleSend}
                    >
                        Verify Code
                    </Button>

                    <div className="text-sm text-sky-200">
                        Didn't receive the code?{" "}
                        <Button
                            variant="link"
                            className="p-0 h-auto text-white underline"
                            onClick={handleResend}
                            disabled={remaining! > 0 || isPending}
                        >
                            Resend Code
                        </Button>
                    </div>

                    <div className="flex items-start text-sm text-sky-300/70 max-w-xs text-center">
                        <Info className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
                        <span>
                            If you don't see the email in your inbox, please check your spam folder.
                            The verification code will expire in 10 minutes.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}