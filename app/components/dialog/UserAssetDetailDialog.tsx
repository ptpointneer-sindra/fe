import { X, XCircle } from "lucide-react"
import { Button } from "~/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogClose,
} from "~/components/ui/dialog"

// Definisikan props agar komponen ini reusable
interface ErrorDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const UserAssetDetailDialog = ({
    open,
    onOpenChange,
}: ErrorDialogProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseButton={false} className="rounded-xl sm:max-w-5xl border-0 p-0 font-[Instrument_Sans]">
                <DialogHeader className="bg-[#013763] w-full text-white rounded-t-xl">
                    <div className="flex flex-col items-center justify-center px-6 py-4 border-b">
                        <h1 className="text-2xl">Asset Details</h1>
                        <p className="text-sm text-[#DBEAFE]">Quick overview of asset status and recent activity</p>
                    </div>
                </DialogHeader>

                <div className="w-full space-y-6 px-6 pb-10 overflow-y-scroll max-h-[calc(100dvh-256px)]">
                    <div className="rounded-xl border p-6 space-y-4">
                        <h2 className="font-semibold text-[#1F2937]">Asset Overview</h2>
                        <div className="grid grid-cols-2 gap-y-4 text-sm text-gray-700">
                            <div>
                                <p className="text-gray-500">Asset ID</p>
                                <p>ASSET-ICT-001</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Model</p>
                                <p>Daikin ServerCool 12HP</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Asset Name</p>
                                <p>Server Room AC Unit</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Serial Number</p>
                                <p>SN-AC2025X91</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Category</p>
                                <p>Hardware</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs">Active</span>
                                <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs">High</span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border p-6 space-y-4">
                        <h2 className="font-semibold text-[#1F2937]">Location & PIC Information</h2>
                        <div className="grid grid-cols-2 gap-y-4 text-sm text-gray-700">
                            <div>
                                <p className="text-gray-500">Location</p>
                                <p>ICT Building A – Room Server</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Contact</p>
                                <p>+62 812 3456 7890</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Assigned PIC / User</p>
                                <p>John Doe (ICT Division)</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Department</p>
                                <p>Infrastructure Support Unit</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t px-6 py-4 flex justify-end">
                    <DialogClose asChild>
                        <Button className="bg-gray-700 text-white hover:bg-gray-800 rounded-lg px-8 py-2">
                            Close
                        </Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default UserAssetDetailDialog