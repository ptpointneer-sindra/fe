import { useState } from "react"

const ThirdStep = ({ onSend, isProcessing }: { onSend: (password: string) => void, isProcessing: boolean }) => {
    const [password, setPassword] = useState("")
    const [confirm, setConfirm] = useState("")
    return (
        <>
            <h1 className="text-3xl font-semibold text-center tracking-wide">Set New Password</h1>
            <p className="mt-2 text-white text-center tracking-wide mb-24">
                Create strong and secure new password
            </p>
            <input
                type="password"
                placeholder="New Password *"
                className="p-4 py-3 rounded-2xl w-full bg-white placeholder:text-[#A3A3A3] text-accent mb-4"
                value={password}
                onChange={e => setPassword(e.target.value)} />
            <input
                type="password"
                placeholder="Confirm Password *"
                className="p-4 py-3 rounded-2xl w-full bg-white placeholder:text-[#A3A3A3] text-accent mb-24"
                value={confirm}
                onChange={e => setConfirm(e.target.value)} />
            <button className="p-3 px-4 bg-[#E9F8FE] hover:bg-[#E9F8FE]/90 text-accent rounded-md min-w-48 text-lg" onClick={() => onSend(password)} disabled={isProcessing}>Save Password</button>
        </>
    )
}

export default ThirdStep