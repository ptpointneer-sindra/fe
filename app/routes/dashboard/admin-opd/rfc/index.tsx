import { useState } from "react"
import { useNavigate } from "react-router"
import { RfcRow, type RfcItemProps } from "~/components/dashboard/admin-opd/RFCRow"
import RFCSummaryCard from "~/components/dashboard/admin-opd/RFCSummaryCard"
import CheckSolid from "~/components/icons/CheckSolid"
import ClockSolid from "~/components/icons/ClockSolid"
import CrossSolid from "~/components/icons/CrossSolid"
import RFCIcon from "~/components/icons/RFCIcon"
import { Card } from "~/components/ui/card"
import { useGetRfc } from "~/hooks/api/rfc/useGetRfc"
import { cn } from "~/lib/utils"
import type { Rfc } from "~/types/api/rfc"

export const RfcTabs: React.FC<{
    current: string;
    onChange: (val: string) => void;
}> = ({ current, onChange }) => {
    const tabs = ["All RFCs", 'Pending', 'Submitted', 'Approved', 'Rejected'];


    return (
        <div className="flex items-center gap-6 border-b px-4 pb-2">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => onChange(tab)}
                    className={cn(
                        "pb-2 text-sm font-medium transition-colors",
                        current === tab
                            ? "text-blue-600 border-b-2 border-blue-600"
                            : "text-gray-500 hover:text-gray-700"
                    )}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};

interface RfcListProps {
    items: Rfc[];
}

const RfcList: React.FC<RfcListProps> = ({ items }) => {
    const navigate = useNavigate()
    return (
        <div className="w-full space-y-4 px-4">
            {items.map((item) => (
                <RfcRow key={item.id} rfc={item} onClick={() => navigate(`/dashboard/admin-opd/rfc/${item.id}`)} />
            ))}
        </div>
    );
};

const RFCPage = () => {
    const [activeTab, setActiveTab] = useState("All RFCs");
    const getRfc = useGetRfc();

    if (getRfc.isPending || !getRfc.data)
        return null;

    const data = getRfc.data.data;

    // pastikan array
    const rfcs = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];

    // filtering
    const filtered = rfcs.filter((item) => {
        if (activeTab === "All RFCs") return true;
        return item.status === activeTab.toLowerCase();
    });


    return (
        <>
            <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Request for Change
            </h1>
            <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
                Manage and monitor all change requests across the organization
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <RFCSummaryCard value="156" title="Total RFCs" colorVariant="blue" icon={<RFCIcon />} />
                <RFCSummaryCard value="25" title="Pending" colorVariant="yellow" icon={<ClockSolid />} />
                <RFCSummaryCard value="89" title="Approved" colorVariant="green" icon={<CheckSolid />} />
                <RFCSummaryCard value="25" title="Rejected" colorVariant="red" icon={<CrossSolid />} />
            </div>
            <Card className="font-[Instrument_Sans]">
                <RfcTabs current={activeTab} onChange={setActiveTab} />
                <RfcList items={filtered ?? []} />
            </Card>
        </>
    )
}

export default RFCPage