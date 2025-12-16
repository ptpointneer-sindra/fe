import { Plus } from "lucide-react"
import { useState } from "react"
import FAQListTable from "~/components/dashboard/admin-opd/FAQListTable"
import BigAlertDialog from "~/components/dialog/BigAlertDialog"
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog"
import CreateFAQDialog from "~/components/dialog/CreateFAQDialog"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { useCreateFaq } from "~/hooks/api/faq/useCreateFaq"
import { useDeleteFaq } from "~/hooks/api/faq/useDeleteFaq"
import { useGetFaq } from "~/hooks/api/faq/useGetFaq"
import type { Faq } from "~/types/api/faq"

const DashboardPage = () => {
    const [open, setOpen] = useState(false)
    const [selectedFaq, setSelectedFaq] = useState<Faq | undefined>()
    const [success, setSuccess] = useState(false)
    const [removed, setRemoved] = useState(false)
    const [remove, setRemove] = useState(false)
    const faq = useGetFaq()
    const createFaq = useCreateFaq()
    const deleteFaq = useDeleteFaq()

    const handleDelete = () => {
        deleteFaq.mutate(selectedFaq?.id, {
            onSuccess(data, variables, onMutateResult, context) {
                setRemove(false)
                setRemoved(true)
                faq.refetch()
            },
        })
    }

    const handleForm = (question: string, answer: string, isPublished: boolean, id?: any) => {
        if (id) {
            handleCreate
        } else {
            handleCreate(question, answer, isPublished)
        }
    }

    const handleCreate = (question: string, answer: string, isPublished: boolean) => {
        createFaq.mutate({ question, answer, is_published: isPublished }, {
            onSuccess: () => {
                faq.refetch()
                setSuccess(true)
                setOpen(false)
            }
        })
    }

    return (
        <div className="w-full">
            <CreateFAQDialog
                faq={selectedFaq}
                open={open}
                onOpenChange={setOpen}
                onConfirm={handleForm}
                isPending={createFaq.isPending} />
            <ConfirmFormActionDialog
                title="Are you sure you want to remove this FAQ?"
                description="This action will permanently delete the FAQ from the list"
                confirmText="Yes"
                cancelText="No"
                onConfirm={handleDelete}
                onOpenChange={setRemove}
                isPending={deleteFaq.isPending}
                open={remove} />
            <BigAlertDialog
                title="FAQ Published!"
                description="Your FAQ has been successfully published!"
                confirmText="OK"
                open={success}
                onOpenChange={setSuccess} />
            <BigAlertDialog
                title="FAQ Removed"
                description="FAQ has been removed successfully"
                confirmText="OK"
                open={removed}
                onOpenChange={setRemoved} />
            <div className="flex flex-row justify-between items-center mb-6">
                <div className="flex flex-col">
                    <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                        FAQ Management
                    </h1>
                    <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
                        Manage frequently asked questions for city services
                    </p>
                </div>
                <Button onClick={() => { setSelectedFaq(undefined); setOpen(true) }} className="font-[Instrument_Sans] bg-[#013A63] hover:bg-[#01497C] text-white" size="lg"><Plus size={36} className="mr-2" /> Create FAQ</Button>

            </div>
            <Card>
                <CardHeader className="flex justify-between pb-0 text-[#111827]">
                    <CardTitle className="text-lg font-[Instrument_Sans]">
                        FAQ List
                    </CardTitle>
                    <Select defaultValue="all" >
                        <SelectTrigger className="w-[180px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Show - All</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                        </SelectContent>
                    </Select>
                </CardHeader>
                <CardContent>
                    <FAQListTable faqs={faq.data ? faq.data.data : []} onEdit={(faq) => { setSelectedFaq(faq); setOpen(true) }} onDelete={(faq) => { setSelectedFaq(faq); setRemove(true) }} />
                </CardContent>
            </Card>
        </div>
    )
}

export default DashboardPage