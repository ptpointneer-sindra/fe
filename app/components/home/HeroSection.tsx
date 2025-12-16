import { useState } from "react"
import { useNavigate } from "react-router"
import { useUserStore } from "~/stores/useUserStore"

const HeroSection = () => {
    const { user } = useUserStore()
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    const handleSearch = () => {
        if (!user) {
            navigate('/auth/login')
            return
        }

        navigate(`/my-ticket?q=${search}`)

    }
    return (
        <section className="w-full min-h-dvh bg-gradient-to-b from-[#0189C8CC] to-[#32CDA5BF] flex justify-center items-center">
            <div className="flex flex-col max-w-6xl justify-center items-center px-4 sm:px-6 lg:px-8">
                <h1 className="font-[Syne] text-accent font-semibold text-4xl sm:text-5xl lg:text-7xl text-shadow-lg text-center">Welcome SINDRA</h1>
                <h3 className="font-[Instrument_Sans] font-semibold text-xl sm:text-2xl lg:text-4xl text-white italic text-shadow-lg mt-8 mb-16 text-center">SERVICE INCIDENT AND DIGITAL RESPONSE APLLICATION</h3>
                <p className="font-[Instrument_Sans] font-medium text-sm sm:text-base lg:text-xl text-accent mb-4 text-center">Track Your Ticket Here</p>

                <div className="relative w-full max-w-xl">
                    <input value={search} onChange={e => setSearch(e.target.value)} type="text" className="py-1.5 p-2 lg:py-3 lg:p-4 rounded-lg w-full border-primary border shadow-lg bg-white" />
                    <button onClick={handleSearch} className="absolute top-1/2 -translate-y-1/2 right-1 p-1 px-1.5 lg:p-2 lg:px-3 bg-primary rounded-md text-white font-[Instrument_Sans] text-sm lg:text-base">Search</button>
                </div>
            </div>
        </section>
    )
}

export default HeroSection