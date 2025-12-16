import { useState } from "react";
import { useNavigate } from "react-router";
import KnowledgeListTable from "~/components/dashboard/admin-kota/KnowledgeListTable";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "~/components/ui/select";
import { useGetKnowledge } from "~/hooks/api/knowledge/useGetKnowledge";
import type { KnowledgeBase } from "~/types/api/knowledge";

const DashboardPage = () => {
    const [published, setPublished] = useState("all");
    const knowledge = useGetKnowledge(
        published === "all" ? undefined : { is_published: Number(published) }
    );
    const navigate = useNavigate()


    return (
        <div className="w-full">
            <div className="flex flex-row justify-between items-center mb-6">
                <div className="flex flex-col">
                    <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                        Manage Solution Articles
                    </h1>
                    <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
                        Manage solution articles for user knowledge base
                    </p>
                </div>
            </div>
            <Card>
                <CardHeader className="flex justify-between pb-0 text-[#111827]">
                    <CardTitle className="text-lg font-[Instrument_Sans]">
                        FAQ List
                    </CardTitle>
                    <Select value={published} onValueChange={setPublished}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Show - All</SelectItem>
                            <SelectItem value="0">Draft</SelectItem>
                            <SelectItem value="1">Published</SelectItem>
                        </SelectContent>
                    </Select>
                </CardHeader>
                <CardContent>
                    <KnowledgeListTable
                        faqs={knowledge.data ? knowledge.data.data : []}
                        onClick={(faq) => {
                            navigate(`/dashboard/admin-kota/knowledge/${faq.id}`);
                        }}
                    />
                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardPage;
