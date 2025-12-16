import { useEffect, useState } from "react"
import { Info } from "lucide-react"
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "~/components/ui/input-otp"
import { Button } from "~/components/ui/button"
import { cn } from "~/lib/utils"
import { useAuthStore } from "~/stores/useAuthStore"

const SecondStep = ({ onSend, onBackToOne, isProcessing }: { onSend: (otp: string) => void, onBackToOne: () => void, isProcessing: boolean }) => {
    const [otp, setOtp] = useState("")
    const [otpExpire, setOtpExpire] = useState<number | null>(null)
    const [remaining, setRemaining] = useState<number | null>(null)
    const { forgotData, clearForgotData, isForgotOtpActive } = useAuthStore()
    // const navigate = useNavigate()

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    useEffect(() => {
        if (!forgotData) {
            onBackToOne()
            return
        }
        setOtpExpire(new Date(forgotData.otp_expires_at).getTime())
    }, [forgotData])

    useEffect(() => {
        if (!otpExpire) return;
        const interval = setInterval(() => {
            const now = Date.now();
            const diff = Math.max(0, Math.floor((otpExpire - now) / 1000)); // sisa detik
            setRemaining(diff);

            if (!isForgotOtpActive()) {
                clearForgotData()
                onBackToOne()
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [otpExpire]);

    const handleResend = () => {
        console.log("Mengirim ulang kode...");
    };

    const handleSend = () => {
        onSend(otp)
    }

    return (
        <>
            <h1 className="text-3xl font-semibold text-center tracking-wide">Reset Email Send!</h1>
            <p className=" text-white text-center text-lg tracking-wide">
                We have send all required instructions details to your mail.
            </p>
            <p className=" text-white text-center tracking-wide mb-8">
                Please check your inbox and enter the 5-digit code below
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
                disabled={otp.length < 6 || remaining === 0 || isProcessing}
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
                    disabled={remaining! > 0 || isProcessing}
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
        </>
    )
}

export default SecondStep