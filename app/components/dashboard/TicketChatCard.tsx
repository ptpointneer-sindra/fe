import { useGetDiscussion } from "~/hooks/api/discussion/useGetDiscussion";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Input } from "../ui/input";
import { useUserStore } from "~/stores/useUserStore";
import type { Discussion } from "~/types/api/ticket";
import moment from "moment";
import { useState, useRef } from "react";
import { Paperclip, X, Loader2, Send } from "lucide-react"; // Icon tambahan
import { useSendDiscussion } from "~/hooks/api/discussion/useSendDiscusstion";

const TicketChatCard = ({ id, status }: { id: string, status: string }) => { // Pastikan type id string agar sesuai
    const discussion = useGetDiscussion(id);
    const sendMessageMutation = useSendDiscussion(); // Init mutation
    const { user } = useUserStore();

    // State local
    const [message, setMessage] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const checkSent = (msg: Discussion) => {
        return (parseInt(msg.user_id) == user?.id!);
    };

    // 1. Handle File
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            // Filter max 2MB (optional validation)
            const validFiles = newFiles.filter(file => file.size <= 2048 * 1024);
            setFiles((prev) => [...prev, ...validFiles]);
        }
    };

    const removeFile = (index: number) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    // 2. Handle Send
    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() && files.length === 0) return;

        const formData = new FormData();
        formData.append('message', message);

        // Loop array file agar terbaca oleh Laravel sebagai attachments[]
        files.forEach((file) => {
            formData.append('attachments[]', file);
        });

        sendMessageMutation.mutate(
            { id, formData },
            {
                onSuccess: () => {
                    setMessage("");
                    setFiles([]);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                    discussion.refetch(); // Refresh data chat
                },
                onError: (err) => {
                    console.error(err);
                }
            }
        );
    };

    return (
        <Card className="p-6 w-full font-[Instrument_Sans] flex flex-col h-full max-h-[600px]">
            <CardHeader className="p-0 mb-4 border-b pb-2">
                <h2 className="text-lg font-semibold text-[#1F2937]">Chat Log</h2>
            </CardHeader>

            <CardContent className="space-y-4 p-0 flex-1 flex flex-col overflow-hidden">
                {/* Chat History Area */}
                <div className="space-y-3 flex-1 overflow-y-auto pr-2 min-h-[200px]">
                    {discussion.data?.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex flex-col ${checkSent(msg) ? 'items-end' : 'items-start'}`}
                        >
                            <div
                                className={`max-w-[85%] px-4 py-3 rounded-lg text-sm leading-relaxed ${checkSent(msg)
                                    ? "bg-[#0189C8] ml-auto text-white"
                                    : "bg-[#E5E7EB] text-[#1F2937]"
                                    }`}
                            >
                                <p>{msg.message}</p>

                                {/* Tampilkan gambar jika ada attachment di history */}
                                {msg.attachments && msg.attachments.length > 0 && (
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        {msg.attachments.map((img, idx) => (
                                            <div key={idx} className="bg-white/10 rounded overflow-hidden">
                                                <img
                                                    src={`${import.meta.env.VITE_API_URL}/storage/${img.file_path}`}
                                                    alt="attachment"
                                                    className="w-full h-auto object-cover max-h-[100px]"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1 px-1">
                                {msg.user?.name} – {moment(msg.created_at).format("DD MMM, HH:mm")}
                            </p>
                        </div>
                    ))}
                    {discussion.data?.length === 0 && (
                        <p className="text-center text-sm text-gray-400 py-4">No messages yet.</p>
                    )}
                </div>

                {/* Input Area */}
                <div className="pt-2 border-t mt-auto">
                    {/* File Previews */}
                    {files.length > 0 && (
                        <div className="flex gap-2 mb-2 overflow-x-auto pb-1 scrollbar-hide">
                            {files.map((file, idx) => (
                                <div key={idx} className="relative bg-gray-100 border rounded px-2 py-1 min-w-[80px] flex items-center gap-2">
                                    <span className="text-xs truncate max-w-[100px] text-gray-600">{file.name}</span>
                                    <button
                                        onClick={() => removeFile(idx)}
                                        className="text-gray-400 hover:text-red-500"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                    {status != 'closed' ?
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                            {/* Hidden File Input */}
                            <input
                                type="file"
                                multiple
                                ref={fileInputRef}
                                className="hidden"
                                onChange={handleFileChange}
                            />

                            {/* Attachment Button */}
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="text-gray-500 hover:text-[#0189C8] shrink-0"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={sendMessageMutation.isPending}
                            >
                                <Paperclip className="w-5 h-5" />
                            </Button>

                            {/* Text Input */}
                            <Input
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                type="text"
                                placeholder="Type your message..."
                                className="flex-1"
                                disabled={sendMessageMutation.isPending}
                            />

                            {/* Send Button */}
                            <Button
                                type="submit"
                                className="px-4 bg-[#0189C8] hover:bg-[#017ab3]"
                                disabled={sendMessageMutation.isPending || (!message && files.length === 0)}
                            >
                                {sendMessageMutation.isPending ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Send className="w-4 h-4" />
                                )}
                            </Button>
                        </form> :
                        <div className="text-center p-4 bg-gray-50 rounded-lg text-sm text-gray-500">
                            Tiket ini sudah ditutup, Anda tidak dapat mengirim pesan lagi.
                        </div>}
                </div>
            </CardContent>
        </Card>
    );
};

export default TicketChatCard;