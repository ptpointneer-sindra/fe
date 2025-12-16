import { Button } from "~/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogClose,
} from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { Textarea } from "~/components/ui/textarea"
import { Select, SelectContent, SelectTrigger, SelectItem, SelectValue } from "~/components/ui/select"
import { useEffect, useState } from "react"
import { CalendarIcon, UploadCloud, X } from "lucide-react"
import { Popover, PopoverTrigger, PopoverContent } from "~/components/ui/popover"
import { Calendar } from "~/components/ui/calendar"
import Wysiwyg from "./Wysiwyg"
import moment from "moment"
import { useGetCategory } from "~/hooks/api/category/useGetCategory"

interface KnowledgeBaseDialogProps {
    open: boolean
    faq?: any
    isPending: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: (data: FormData) => void
}

const KnowledgeBaseDialog = ({
    open,
    onOpenChange,
    faq,
    onConfirm,
    isPending
}: KnowledgeBaseDialogProps) => {

    const [title, setTitle] = useState("")
    const [summary, setSummary] = useState("")
    const [category, setCategory] = useState("")
    const [date, setDate] = useState<Date | null>(null)
    const [solution, setSolution] = useState("")
    const [file, setFile] = useState<File | null>(null)

    useEffect(() => {
        setTitle(faq?.title ?? "")
        setSummary(faq?.summary ?? "")
        setCategory(faq?.category ?? "")
        setDate(faq?.date ? new Date(faq.date) : null)
        setSolution(faq?.solution ?? "")
    }, [faq, open])

    const categoryData = useGetCategory()

    const onSubmit = () => {
        const formData = new FormData();

        formData.append("category_id", category);
        formData.append("title", title);
        formData.append("brief", summary);
        formData.append("content", solution);
        formData.append("is_published", '0');

        if (file) {
            formData.append("image", file);
        }


        onConfirm(formData)
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="rounded-xl sm:max-w-5xl border-0 p-0 font-[Instrument_Sans]"
            >
                {/* HEADER */}
                <DialogHeader className="bg-[#013763] w-full text-white rounded-t-xl">
                    <div className="flex flex-col items-center justify-center px-6 py-4 border-b">
                        <h1 className="text-2xl font-medium">Form Create Article</h1>
                        <p className="text-sm text-[#DBEAFE] mt-1">Write and publish a new knowledge base article</p>
                    </div>

                    <DialogClose className="absolute right-4 top-4 text-white opacity-70 hover:opacity-100">
                        <X />
                    </DialogClose>
                </DialogHeader>

                {/* FORM */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 px-8 py-6 overflow-y-auto max-h-[calc(100dvh-200px)]">

                    {/* LEFT SIDE */}
                    <div className="space-y-6">

                        {/* Title */}
                        <div className="space-y-1">
                            <Label className="text-base font-semibold">Article Title <span className="text-red-500">*</span></Label>
                            <Input
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                placeholder="Enter a clear and descriptive article title"
                                className="text-[#6B7280] p-3 h-12"
                            />
                        </div>

                        {/* Category */}
                        <div className="space-y-1">
                            <Label className="text-base font-semibold">Category <span className="text-red-500">*</span></Label>
                            <Select value={category} onValueChange={setCategory} >
                                <SelectTrigger className="p-3 h-auto min-w-48"
                                    size={"lg"}>
                                    <SelectValue placeholder="Select Article Category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categoryData?.data?.data.map(c => <SelectItem value={"" + c.id}>{c.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Date */}
                        <div className="space-y-1">
                            <Label className="text-base font-semibold">Date <span className="text-red-500">*</span></Label>

                            <Popover>
                                <PopoverTrigger asChild>
                                    <button className="border rounded-lg p-3 w-full h-12 text-left flex items-center justify-between text-gray-500">
                                        {date ? moment(date).format("DD MMM YYYY") : "Select date"}
                                        <CalendarIcon className="h-4 w-4 opacity-70" />
                                    </button>
                                </PopoverTrigger>
                                <PopoverContent className="p-0">
                                    {/* @ts-ignore */}
                                    <Calendar className="w-full" mode="single" selected={date!} onSelect={setDate} />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="space-y-6">

                        {/* Summary */}
                        <div className="space-y-1">
                            <Label className="text-base font-semibold">Brief Problem Summary <span className="text-red-500">*</span></Label>
                            <Textarea
                                value={summary}
                                onChange={e => setSummary(e.target.value)}
                                placeholder="Describe a brief summary of the issue experienced."
                                className="h-24 resize-none"
                            />
                            <p className="text-xs text-gray-400">Maximum 200 characters</p>
                        </div>

                        {/* Solution / WYSIWYG */}
                        <div className="space-y-1">
                            <Label className="text-base font-semibold">Deskripsi Solusi <span className="text-red-500">*</span></Label>
                            <Wysiwyg value={solution} onChange={(a: string) => { console.log(a); setSolution(a) }} />
                        </div>

                        {/* File Upload */}
                        <div className="space-y-1">
                            <Label className="text-base font-semibold">File Attachment (Optional)</Label>

                            <label className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer text-gray-500">
                                <UploadCloud className="h-8 w-8 mb-2" />
                                <p>Click to upload</p>
                                <p className="text-xs text-gray-400">PDF, DOCX, JPG, PNG (Max. 2MB)</p>

                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                                />
                            </label>

                            {file && (
                                <p className="text-sm mt-1 text-gray-600">
                                    Selected File: <strong>{file.name}</strong>
                                </p>
                            )}
                        </div>

                    </div>
                </div>

                {/* FOOTER */}
                <div className="border-t bg-white px-8 py-4 flex justify-end gap-3">
                    <Button
                        disabled={isPending}
                        onClick={onSubmit}
                        className="bg-[#013A63] hover:bg-[#01497C] text-white rounded-lg px-6 py-2 w-36"
                    >
                        Save Draft
                    </Button>
                </div>

            </DialogContent>
        </Dialog>
    )
}

export default KnowledgeBaseDialog
