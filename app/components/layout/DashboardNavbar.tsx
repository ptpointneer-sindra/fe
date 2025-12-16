import { Bell, Languages, Menu, MessageSquare } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"
import LogoutButton from "./LogoutButton"
import { Link } from "react-router"

const DashboardNavbar = ({ collapsed, setCollapsed }: { collapsed: boolean, setCollapsed: (collapsed: boolean) => void }) => {
    return (
        <div className="flex flex-row bg-[#013763] w-full sticky inset-0 h-20 p-2 justify-between items-center z-50 px-4 md:px-8 lg:px-16 ">
            <div className="flex flex-col justify-center items-center">
                <img className="max-w-16" src="/logo.png" alt="" />
                <h1 className="text-white font-[Arimo] font-bold tracking-widest">SINDRA</h1>
            </div>
            <div className="flex-1 ml-8">
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="w-12 h-12 rounded-md hover:bg-[#0C6D9A] transition-all items-center"
                >
                    <Menu stroke="white" className={`transition-transform w-6 h-6 mx-auto`} />
                </button>
            </div>
            <div className="flex flex-row gap-4 justify-center items-center">
                <MessageSquare stroke="white" fill="white" />
                <Languages stroke="white" />
                <Bell stroke="white" />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="w-10 aspect-square rounded-full cursor-pointer">
                            <img className="w-10 aspect-square rounded-full" src="https://avatar.iran.liara.run/public" alt="" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-[#013763CC] font-[Instrument_Sans] hover:bg-[#013763CC] focus:bg-[#013763CC] text-white focus:text-white backdrop-blur-sm rounded-lg p-3 border border-transparent">
                        <DropdownMenuItem asChild>
                            <Link to="/profile" className="flex items-center ...">View Profile</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link to="/profile" className="flex items-center ...">Settings</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link to="/profile" className="flex items-center ...">Notification</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <LogoutButton />
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    )
}

export default DashboardNavbar