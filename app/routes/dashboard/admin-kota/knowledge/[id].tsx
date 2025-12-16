import Calendar from "~/components/dashboard/kepala/Calendar"
import { Card } from "~/components/ui/card"
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { useGetKnowledgeDetail } from "~/hooks/api/knowledge/useGetKnowledgeDetail";
import { useParams } from "react-router";
import moment from "moment";
import { Button } from "~/components/ui/button";
import BigAlertDialog from "~/components/dialog/BigAlertDialog";
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog";
import { useState } from "react";
import { useCreateKnowledge } from "~/hooks/api/knowledge/useCreateKnowledge";
import { useUpdateKnowledge } from "~/hooks/api/knowledge/useUpdateKnowledge";

const KnowledgeBaseDetailPage = () => {
    const { id } = useParams()
    const knowledge = useGetKnowledgeDetail(id!)

    const [reject, setReject] = useState(false)
    const [rejectSuccess, setRejectSuccess] = useState(false)
    const [approve, setApprove] = useState(false)
    const [approveSuccess, setApproveSuccess] = useState(false)
    const updateKnowledge = useUpdateKnowledge()

    const handleSubmit = (value: boolean) => {
        updateKnowledge.mutate({ id: id!, isPublished: value ? true : false }, {
            onSuccess: () => {
                knowledge.refetch();
                if (value) {
                    setApprove(false)
                    setApproveSuccess(true)
                } else {
                    setReject(false)
                    setRejectSuccess(true)
                }
            },
        });
    }

    return (
        <>
            <BigAlertDialog
                title="Article Rejected!"
                description="The article has been send to the Author"
                open={rejectSuccess}
                onOpenChange={setRejectSuccess}
                confirmText="OK"
            />
            <BigAlertDialog
                title="Article Published Successfully!"
                description="The Article has been Published and now all users can read the Article."
                open={approveSuccess}
                onOpenChange={setApproveSuccess}
                confirmText="OK"
            />
            <ConfirmFormActionDialog
                title="Are you sure reject this Article?"
                description="This Article will be send to technician"
                confirmText="Yes"
                cancelText="No"
                onConfirm={() => handleSubmit(false)}
                open={reject}
                onOpenChange={setReject}
                isPending={updateKnowledge.isPending} />
            <ConfirmFormActionDialog
                title="Are you sure you want to publish this article?"
                description="This article will be visible to all users."
                confirmText="Yes"
                cancelText="No"
                onConfirm={() => handleSubmit(true)}
                open={approve}
                onOpenChange={setApprove}
                isPending={updateKnowledge.isPending} />
            <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Manage Article
            </h1>
            <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
                Approve or reject Article
            </p>
            <section className="w-full font-[Instrument_Sans]">
                <Card className="p-6 space-y-4">
                    {/* Title */}
                    <h1 className="text-2xl font-semibold">
                        {knowledge.data?.data.title}
                    </h1>

                    {/* Meta */}
                    <div className="text-sm text-muted-foreground space-x-2">
                        <span>Author: {knowledge.data?.data.author?.name}</span>
                        <Separator orientation="vertical" className="inline h-4" />
                        <span>Published: {moment(knowledge.data?.data.created_at).format("DD MMMM YYYY")}</span>
                        <Separator orientation="vertical" className="inline h-4" />
                        <span>Category: {knowledge.data?.data.category.name}</span>
                    </div>

                    <img src={knowledge.data?.data.image_url} className="max-h-64 w-full" alt="" />

                    <Separator />

                    <article
                        className="prose max-w-none prose-gray tiptap"
                        dangerouslySetInnerHTML={{ __html: knowledge.data?.data?.content ?? '' }}>
                    </article>
                </Card>
                <div className="flex flex-row gap-4 w-full justify-end">
                    <Button
                        onClick={() => setReject(true)}
                        className="max-w-48 w-full bg-[#013A63] hover:bg-[#01497C] text-white text-base font-medium"
                        size="lg"
                    >
                        Reject
                    </Button>
                    <Button
                        onClick={() => setApprove(true)}
                        className="max-w-48 w-full bg-[#013A63] hover:bg-[#01497C] text-white text-base font-medium"
                        size="lg"
                    >
                        Approve
                    </Button>
                </div>
            </section>
        </>
    )
}

export default KnowledgeBaseDetailPage