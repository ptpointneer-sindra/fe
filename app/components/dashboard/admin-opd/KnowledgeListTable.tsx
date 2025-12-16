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
import type { Faq } from "~/types/api/faq"
import type { KnowledgeBase } from "~/types/api/knowledge"

// Data dummy yang baru
const faqData = [
    {
        "question": "How to apply for building permits online?",
        "answer": "To apply for building permits online, visit our portal and submit the required documents...",
        "last_updated": "2025-10-15T00:00:00Z",
        "status": "Published"
    },
    {
        "question": "What documents are needed for business license?",
        "answer": "For business license application, you need to provide company registration...",
        "last_updated": "2025-10-14T00:00:00Z",
        "status": "Published"
    },
    {
        "question": "How to pay municipal taxes online?",
        "answer": "Municipal taxes can be paid through our online payment system using...",
        "last_updated": "2025-10-13T00:00:00Z",
        "status": "Draft"
    },
    {
        "question": "Where to report street lighting issues?",
        "answer": "Street lighting issues can be reported through our citizen portal or by calling...",
        "last_updated": "2025-10-12T00:00:00Z",
        "status": "Published"
    }
]

interface FAQListTableProps {
    faqs: KnowledgeBase[] | never[];
    onDelete: (faq: KnowledgeBase) => void,
    onEdit: (faq: KnowledgeBase) => void
}


const KnowledgeListTable: React.FC<FAQListTableProps> = ({ faqs, onEdit, onDelete }) => {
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

            <TableBody className="font-[Inter] text-sm text-[#374   151]">
                {faqs.map((item, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium p-4 text-[#111827]">{item.title}</TableCell>
                        <TableCell>{item.category_id}</TableCell>
                        <TableCell className="text-[#6B7280]">{moment(item.created_at).format('MMM D, YYYY')}</TableCell>
                        <TableCell>{renderStatus(item.is_published)}</TableCell>
                        <TableCell>
                            <div className="flex justify-start gap-2">
                                <span onClick={() => onEdit(item)} className="text-blue-500 cursor-pointer">✏️</span>
                                <span onClick={() => onDelete(item)} className="text-red-500 cursor-pointer">🗑️</span>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>

    )
}

export default KnowledgeListTable