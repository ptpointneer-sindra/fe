import { useState } from "react"

const FirstStep = ({ onSend, isProcessing }: { onSend: (email: string) => void, isProcessing: boolean }) => {
    const [email, setEmail] = useState("")
    return (
        <>
            <h1 className="text-3xl font-semibold text-center tracking-wide">Reset Password</h1>
            <p className="mt-2 text-white text-center tracking-wide mb-8">
                Enter your Email to reset your password!
            </p>
            <input
                type="text"
                placeholder="eg : ptpointneer@gmail.com"
                className="p-4 py-3 rounded-2xl w-full bg-white placeholder:text-[#A3A3A3] text-accent mb-16"
                value={email}
                onChange={e => setEmail(e.target.value)} />
            <button className="p-3 px-4 bg-[#E9F8FE] hover:bg-[#E9F8FE]/90 text-accent rounded-md min-w-48 text-lg" onClick={() => onSend(email)} disabled={isProcessing}>Send</button>
        </>
    )
}

export default FirstStep