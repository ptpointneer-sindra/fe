import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import FirstStep from "~/components/auth/reset-password/FirstStep";
import SecondStep from "~/components/auth/reset-password/SecondStep";
import ThirdStep from "~/components/auth/reset-password/ThirdStep";
import { useCheckOtpPassword } from "~/hooks/api/auth/useCheckOtpPassword";
import { useForgotPassword } from "~/hooks/api/auth/useForgotPassword";
import { useResetPassword } from "~/hooks/api/auth/useResetPassword";
import { useAuthStore } from "~/stores/useAuthStore";
import type { Route } from "./+types/reset-password";

const SindraLogo = () => (
    <div className="flex flex-col items-center">
        <img className="w-md" src="/2fa.jpg" alt="" />
    </div>
);

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "SINDRA | Reset Password" },
    { name: "description", content: "Servide Incident and Digital Response Application" },
  ];
}

export default function ResetPasswordPage() {
    const { forgotData, setForgotData, clearForgotData } = useAuthStore()
    const [step, setStep] = useState(1)
    const { mutate: register, isPending: isRegistering } = useForgotPassword()
    const { mutate: checkOtpPassword, isPending: isCheckingOtp } = useCheckOtpPassword()
    const { mutate: resetPassword, isPending: isResetting } = useResetPassword()
    const navigate = useNavigate()

    useEffect(() => {
        if (forgotData?.otp && step !== 3) {
            setStep(3)
            return
        }
        if (forgotData && !forgotData.otp && step !== 2) {
            setStep(2)
            return
        }
        if (!forgotData && step !== 1) {
            setStep(1)
        }
    }, [forgotData?.otp, forgotData?.email])

    const onSendEmail = (email: string) => {
        register({ email }, {
            onSuccess: (res, vars) => {
                setForgotData({ email: vars.email, otp: "", otp_expires_at: res.data.otp_expires_at })
                setStep(2)
            }
        })
    }

    const onBackToOne = () => {
        setStep(1)
    }

    const onVerifyOTP = (otp: string) => {
        checkOtpPassword({ email: forgotData!.email, otp: otp }, {
            onSuccess(res, variables) {
                setForgotData({ ...forgotData!, otp })
            },
        })
    }

    const onResetPassword = (password: string) => {
        resetPassword({ email: forgotData!.email, otp: forgotData!.otp, password, password_confirmation: password }, {
            onSuccess() {
                clearForgotData()
                navigate('/auth/login')
            },
            onError(error) {
                if (error.response.data.message == "OTP sudah kadaluarsa. Silakan minta ulang.") {
                    clearForgotData()
                    navigate('/auth/reset-password')
                }
            }
        })
    }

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

            {/* Right Panel */}
            <div className="flex items-center justify-center p-8 bg-[#013763] text-white font-[Instrument_Sans]">
                <div className="flex flex-col w-full max-w-lg space-y-4 items-center">
                    <div className="flex flex-col justify-center items-center">
                        <img className="w-24" src="/logo.png" alt="" />
                        <h1 className="text-white font-[Arimo] font-bold tracking-wide text-xl">SINDRA</h1>
                    </div>
                    {step == 1 && (<FirstStep onSend={onSendEmail} isProcessing={isRegistering} />)}
                    {step == 2 && (<SecondStep onBackToOne={onBackToOne} onSend={onVerifyOTP} isProcessing={isCheckingOtp} />)}
                    {step == 3 && (<ThirdStep onSend={onResetPassword} isProcessing={false} />)}
                </div>
            </div>
        </div>
    );
}