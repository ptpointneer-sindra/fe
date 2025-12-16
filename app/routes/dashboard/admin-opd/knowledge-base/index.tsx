import { Plus } from "lucide-react";
import { useState } from "react";
import FAQListTable from "~/components/dashboard/admin-opd/FAQListTable";
import KnowledgeListTable from "~/components/dashboard/admin-opd/KnowledgeListTable";
import BigAlertDialog from "~/components/dialog/BigAlertDialog";
import ConfirmFormActionDialog from "~/components/dialog/ConfirmFormActionDialog";
import KnowledgeBaseDialog from "~/components/dialog/opd/KnowledgeBaseDialog";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useCreateKnowledge } from "~/hooks/api/knowledge/useCreateKnowledge";
import { useDeleteKnowledge } from "~/hooks/api/knowledge/useDeleteKnowledge";
import { useGetKnowledge } from "~/hooks/api/knowledge/useGetKnowledge";
import type { KnowledgeBase } from "~/types/api/knowledge";

const DashboardPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<KnowledgeBase | undefined>();
  const [success, setSuccess] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [remove, setRemove] = useState(false);
  const [published, setPublished] = useState("all");
  const knowledge = useGetKnowledge(
    published === "all" ? undefined : { is_published: Number(published) }
  );
  const createKnowledge = useCreateKnowledge();
  const deleteFaq = useDeleteKnowledge();

  const handleDelete = () => {
    deleteFaq.mutate(`${selectedFaq?.id!}`, {
      onSuccess() {
        setRemove(false);
        setRemoved(true);
        knowledge.refetch();
      },
    });
  };

  const handleForm = (form: FormData) => {
    handleCreate(form);
  };

  const handleCreate = (form: FormData) => {
    createKnowledge.mutate(form, {
      onSuccess: () => {
        knowledge.refetch();
        setSuccess(true);
        setOpen(false);
      },
    });
  };

  return (
    <div className="w-full">
      <KnowledgeBaseDialog
        faq={selectedFaq}
        open={open}
        onOpenChange={setOpen}
        onConfirm={handleForm}
        isPending={createKnowledge.isPending}
      />
      <ConfirmFormActionDialog
        title="Are you sure you want to remove this article?"
        description="This action will permanently delete the article from the knowledge base"
        confirmText="Yes"
        cancelText="No"
        onConfirm={handleDelete}
        onOpenChange={setRemove}
        isPending={deleteFaq.isPending}
        open={remove}
      />
      <BigAlertDialog
        title="Article Published!"
        description="Your article has been successfully published!"
        confirmText="OK"
        open={success}
        onOpenChange={setSuccess}
      />
      <BigAlertDialog
        title="Article Removed"
        description="FAQ has been successfully removed"
        confirmText="OK"
        open={removed}
        onOpenChange={setRemoved}
      />
      <div className="flex flex-row justify-between items-center mb-6">
        <div className="flex flex-col">
          <h1 className="font-[Instrument_Sans] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
            Manage Solution Articles
          </h1>
          <p className="font-[Instrument_Sans] text-[#4B5563] mb-6 md:mb-8">
            Manage solution articles for user knowledge base
          </p>
        </div>
        <Button
          onClick={() => {
            setSelectedFaq(undefined);
            setOpen(true);
          }}
          className="font-[Instrument_Sans] bg-[#013A63] hover:bg-[#01497C] text-white"
          size="lg"
        >
          <Plus size={36} className="mr-2" /> Create New Article
        </Button>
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
            onEdit={(faq) => {
              setSelectedFaq(faq);
              setOpen(true);
            }}
            onDelete={(faq) => {
              setSelectedFaq(faq);
              setRemove(true);
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
