import { X, XCircle } from "lucide-react"
import { Button } from "~/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "~/components/ui/dialog"

// Definisikan props agar komponen ini reusable
interface ErrorDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: string;
    description?: string;
}

const AssetDetailDialog = ({
    open,
    onOpenChange,
    title = "Sign In Failed", // Nilai default dari gambar
    description = "An error occurred while signing in. Please try again.", // Nilai default
}: ErrorDialogProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="rounded-xl sm:max-w-5xl border-0 p-0 font-[Instrument_Sans]">
                <DialogHeader className="bg-[#013763] w-full text-white rounded-t-xl">
                    <div className="flex flex-col items-center justify-center px-6 py-4 border-b">
                        <h1 className="text-2xl">Asset Details</h1>
                        <p className="text-sm text-[#DBEAFE]">Quick overview of asset status and recent activity</p>
                        {/* <DialogClose>
                            <X className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                        </DialogClose> */}
                    </div>
                </DialogHeader>

                <div className="w-full space-y-6 px-6 pb-10 overflow-y-scroll max-h-[calc(100dvh-256px)]">
                    {/* Asset Overview Card */}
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

                    {/* Location & PIC */}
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

                    {/* Technical Condition */}
                    <div className="rounded-xl border p-6 space-y-4">
                        <h2 className="font-semibold text-[#1F2937]">Technical & Operational Condition</h2>
                        <div className="grid grid-cols-2 gap-y-4 text-sm text-gray-700">
                            <div>
                                <p className="text-gray-500">Installation Date</p>
                                <p>10/04/2023</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Health Status</p>
                                <p className="text-green-600">Stable – 85%</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Last Maintenance</p>
                                <p>05/11/2025</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Power Usage</p>
                                <p>110W – <span className="text-green-600">Normal</span></p>
                            </div>
                            <div>
                                <p className="text-gray-500">Temperature Sensor</p>
                                <p>22°C</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Incidents */}
                    <div className="rounded-xl border p-6 space-y-4">
                        <h2 className="font-semibold text-[#1F2937]">Recent Incidents Related to This Asset</h2>
                        <table className="w-full text-sm">
                            <thead className="text-gray-500 text-left">
                                <tr>
                                    <th className="pb-2">Ticket ID</th>
                                    <th className="pb-2">Issue Summary</th>
                                    <th className="pb-2">Date</th>
                                    <th className="pb-2">Status</th>
                                    <th className="pb-2">SLA</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-700">
                                <tr className="border-t">
                                    <td className="py-2 text-blue-600">TK-2025-041</td>
                                    <td>Overheat Alert</td>
                                    <td>05/10/2025</td>
                                    <td><span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">Resolved</span></td>
                                    <td><span className="text-green-600">On Time</span></td>
                                </tr>
                                <tr className="border-t">
                                    <td className="py-2 text-blue-600">TK-2025-023</td>
                                    <td>Compressor Noise</td>
                                    <td>20/09/2025</td>
                                    <td><span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs">Ongoing</span></td>
                                    <td><span className="text-red-600">Breached</span></td>
                                </tr>
                                <tr className="border-t">
                                    <td className="py-2 text-blue-600">TK-2024-101</td>
                                    <td>Sensor Calibration</td>
                                    <td>17/08/2024</td>
                                    <td><span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">Resolved</span></td>
                                    <td><span className="text-green-600">On Time</span></td>
                                </tr>
                            </tbody>
                        </table>
                        <p className="text-xs text-gray-500 pt-2">This asset has experienced 3 incidents in the past 6 months.</p>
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

export default AssetDetailDialog