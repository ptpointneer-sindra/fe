import { Eye } from "lucide-react"
import moment from "moment"
import type React from "react"
import { Badge } from "~/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "~/components/ui/table"
import type { KnowledgeBase } from "~/types/api/knowledge"

interface FAQListTableProps {
    faqs: KnowledgeBase[] | never[];
    onClick: (faq: KnowledgeBase) => void,
}


const KnowledgeListTable: React.FC<FAQListTableProps> = ({ faqs, onClick }) => {
    const renderStatus = (status: any) => {
        switch (status) {
            case false:
            case 0:
                return <Badge className="rounded-full bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Draft</Badge>
            case true:
            case 1:
                return <Badge className="rounded-full bg-green-100 text-green-800 hover:bg-green-200">Published</Badge>
            default:
                return <Badge className="rounded-full" variant="secondary">{status}</Badge>
        }
    }

    return (
        <Table className="font-[Instrument_Sans]">
            <TableHeader className="font-medium text-[#374151]">
                <TableRow>
                    <TableHead className="p-4">Article Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Created On</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody className="font-[Inter] text-sm text-[#374151]">
                {faqs.map((item, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium p-4 text-[#111827]">{item.title}</TableCell>
                        <TableCell>{item.category.name}</TableCell>
                        <TableCell className="text-[#6B7280]">{moment(item.created_at).format('MMM D, YYYY')}</TableCell>
                        <TableCell>{renderStatus(item.is_published)}</TableCell>
                        <TableCell>
                            <div className="flex justify-start gap-2">
                                <span onClick={() => onClick(item)} className="text-secondary cursor-pointer"><Eye /></span>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>

    )
}

export default KnowledgeListTable