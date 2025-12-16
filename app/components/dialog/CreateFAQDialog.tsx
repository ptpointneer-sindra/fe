import { Button } from "~/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogClose,
} from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import { Textarea } from "~/components/ui/textarea"
import { Label } from "~/components/ui/label"
import type { Faq } from "~/types/api/faq"
import { useEffect, useState } from "react"

interface CreateFAQDialogProps {
    open: boolean;
    faq?: Faq;
    isPending: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: (question: string, answer: string, isPublished: boolean, id?: any) => void
}

const CreateFAQDialog = ({
    open,
    onOpenChange,
    faq,
    onConfirm,
    isPending
}: CreateFAQDialogProps) => {
    const [question, setQuestion] = useState(faq?.question)
    const [answer, setAnswer] = useState(faq?.answer)

    useEffect(() => {
        setQuestion(faq?.question ?? "");
        setAnswer(faq?.answer ?? "");
    }, [faq, open]);
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseButton={false} className="rounded-xl sm:max-w-4xl border-0 p-0 font-[Instrument_Sans]">
                <DialogHeader className="bg-[#013763] w-full text-white rounded-t-xl">
                    <div className="flex flex-col items-center justify-center px-6 py-4 border-b">
                        <h1 className="text-2xl font-medium">Form Create FAQ</h1>
                        <p className="text-sm text-[#DBEAFE] mt-1">Write and publish a new FAQ</p>
                    </div>
                    <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground text-white">
                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="sr-only">Close</span>
                    </DialogClose>
                </DialogHeader>

                <div className="w-full space-y-8 px-8 py-6 overflow-y-auto max-h-[calc(100dvh-200px)]">
                    <div className="space-y-2">
                        <Label htmlFor="question" className="text-base font-semibold text-[#1F2937]">
                            Question <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            value={question}
                            onChange={e => setQuestion(e.target.value)}
                            id="question"
                            placeholder="Enter a clear and concise question users often ask"
                            className="text-[#6B7280] p-3 h-auto"
                        />
                    </div>

                    {/* 2. Bagian Answer */}
                    <div className="space-y-2">
                        <Label htmlFor="answer" className="text-base font-semibold text-[#1F2937]">
                            Answer <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                            value={answer}
                            onChange={e => setAnswer(e.target.value)}
                            id="answer"
                            placeholder="Provide a clear explanation or solution for the question"
                            className="text-[#6B7280] h-32 p-3 resize-none"
                        />
                        <p className="text-sm text-[#9CA3AF] mt-1">Maximum 200 characters</p>
                    </div>
                </div>

                <div className="border-t px-8 py-4 flex justify-end gap-3">
                    <Button
                        disabled={isPending}
                        onClick={() => onConfirm(question!, answer!, false, faq?.id)}
                        variant="outline"
                        className="font-[Instrument_Sans] bg-[#F3F4F6] border-[#E5E7EB] text-[#374151] hover:text-black hover:bg-gray-50 rounded-lg px-6 py-2 w-36"
                        size="lg"
                    >
                        Save Draft
                    </Button>
                    <Button
                        disabled={isPending}
                        onClick={() => onConfirm(question!, answer!, true, faq?.id)}
                        className="font-[Instrument_Sans] bg-[#013A63] hover:bg-[#01497C] text-white rounded-lg px-6 py-2 w-36"
                        size="lg"
                    >
                        Publish FAQ
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default CreateFAQDialog