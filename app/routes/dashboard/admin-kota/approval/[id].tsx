import { Card } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { CheckCircle, CircleDot } from "lucide-react";

const ApprovalDetail = () => {
    return (
        <div className="font-[Instrument_Sans] p-4 md:p-8 space-y-6">
            <h1 className="text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Approval Management
            </h1>
            <p className="text-[#4B5563] mb-6 md:mb-8">
                Review and approve tickets from Section and Department levels
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* LEFT SIDE */}
                <div className="lg:col-span-2 space-y-6">
                    {/* APPROVAL DETAILS */}
                    <Card className="p-6 rounded-2xl shadow-sm border border-gray-200">
                        <div className="flex justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-800">
                                Approval Details
                            </h2>
                            <span className="text-gray-500 text-sm">Ticket #TK-2024-002</span>
                        </div>

                        <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-1">Problem Description</p>
                            <div className="bg-gray-50 p-4 rounded-xl text-gray-700">
                                Multiple OPD users are unable to access the SPBE application. The login page shows errors.
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                            {/* Reporter */}
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Reported By</p>
                                <div className="flex items-center gap-3">
                                    <img
                                        src="https://i.pravatar.cc/100?img=12"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-semibold text-gray-800">Sarah Wilson</p>
                                        <p className="text-sm text-gray-500">IT Coordinator - Education Dept</p>
                                    </div>
                                </div>
                            </div>

                            {/* Category */}
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Category</p>
                                <Badge className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md">
                                    Application Issue
                                </Badge>
                            </div>
                        </div>
                    </Card>

                    {/* RESOLUTION SUMMARY */}
                    <Card className="p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Resolution Summary</h2>

                        <p className="text-sm text-gray-500 mb-2">Actions Taken</p>
                        <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                            <div className="flex items-start gap-2">
                                <CheckCircle className="text-green-500 h-5 w-5" />
                                <p className="text-gray-700">Identified database connection timeout issue</p>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle className="text-green-500 h-5 w-5" />
                                <p className="text-gray-700">Updated database connection pool settings</p>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle className="text-green-500 h-5 w-5" />
                                <p className="text-gray-700">Restarted application server</p>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle className="text-green-500 h-5 w-5" />
                                <p className="text-gray-700">Verified user authentication is working</p>
                            </div>
                        </div>

                        <p className="text-sm text-gray-500 mt-6 mb-2">Technical Notes</p>
                        <div className="bg-gray-50 p-4 rounded-xl text-gray-700">
                            Root cause was identified as database connection pool exhaustion due to increased load.
                        </div>
                    </Card>
                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6">
                    {/* TIMELINE */}
                    <Card className="p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Timeline</h2>

                        <div className="space-y-5 text-sm">
                            <div>
                                <div className="flex items-center gap-2">
                                    <CircleDot className="text-blue-500 h-4 w-4" />
                                    <p className="font-medium">Ticket Created</p>
                                </div>
                                <p className="text-gray-500 ml-6">Nov 1, 2025 – 9:15 AM</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <CircleDot className="text-blue-400 h-4 w-4" />
                                    <p className="font-medium">Assigned to Technician</p>
                                </div>
                                <p className="text-gray-500 ml-6">Nov 1, 2025 – 9:30 AM</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <CircleDot className="text-orange-500 h-4 w-4" />
                                    <p className="font-medium">Investigation Started</p>
                                </div>
                                <p className="text-gray-500 ml-6">Nov 1, 2025 – 10:00 AM</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <CircleDot className="text-green-500 h-4 w-4" />
                                    <p className="font-medium">Issue Resolved</p>
                                </div>
                                <p className="text-gray-500 ml-6">Nov 2, 2025 – 2:45 PM</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <CircleDot className="text-yellow-500 h-4 w-4" />
                                    <p className="font-medium">Awaiting Approval</p>
                                </div>
                                <p className="text-gray-500 ml-6">Nov 2, 2025 – 3:00 PM</p>
                            </div>
                        </div>
                    </Card>

                    {/* SLA STATUS */}
                    <Card className="p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">SLA Status</h2>

                        <div className="text-sm space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Resolution Target</span>
                                <span className="font-medium text-gray-800">4 hours</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Time Elapsed</span>
                                <span className="font-medium text-gray-800">2h 45m</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Time Remaining</span>
                                <span className="font-medium text-orange-600">1h 15m</span>
                            </div>

                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-2">
                                <div className="h-full bg-green-500 w-[70%]"></div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ApprovalDetail;
