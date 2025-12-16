import { Accessibility, Moon, Sun, Underline, ZoomIn, ZoomOut } from "lucide-react"
import { useState } from "react"
import {
    Drawer,
    DrawerContent,
} from "~/components/ui/drawer"

const AccessibilityButton = () => {
    const [open, setOpen] = useState(false)

    return (
        <>
            <button className="fixed right-8 bottom-8 w-24 aspect-square flex justify-center items-center rounded-full bg-accent cursor-pointer" onClick={() => setOpen(true)}>
                <Accessibility size={64} color="#ffffff" />
            </button>
            <Drawer open={open} onOpenChange={setOpen} direction="right">
                <DrawerContent className="border-t border-l border-b border-accent font-[Instrument_Sans]">
                    <div className="p-8 bg-accent text-white">
                        <h1 className="text-center font-bold text-xl">Accessibility Tools</h1>
                    </div>
                    <div className="py-8">
                        <button className="flex flex-row items-center gap-4 w-full p-8 py-3 text-left hover:bg-accent hover:text-white transition-all"><ZoomIn />Increase Text</button>
                        <button className="flex flex-row items-center gap-4 w-full p-8 py-3 text-left hover:bg-accent hover:text-white transition-all"><ZoomOut />Decrease Text</button>
                        <button className="flex flex-row items-center gap-4 w-full p-8 py-3 text-left hover:bg-accent hover:text-white transition-all"><Moon />Dark Mode</button>
                        <button className="flex flex-row items-center gap-4 w-full p-8 py-3 text-left hover:bg-accent hover:text-white transition-all"><Sun />Light Mode</button>
                        <button className="flex flex-row items-center gap-4 w-full p-8 py-3 text-left hover:bg-accent hover:text-white transition-all"><Underline />Link Underline</button>
                    </div>
                </DrawerContent>
            </Drawer>
        </>
    )
}

export default AccessibilityButton