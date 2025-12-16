import { Button } from '~/components/ui/button';
import { Card } from '~/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Star, Paperclip, Send, X, Loader2 } from 'lucide-react'; // Import Icon tambahan
import { useState, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useGetTicketDetail } from '~/hooks/api/ticket/useGetTicketDetail';
import moment from 'moment';
import { useGetDiscussion } from '~/hooks/api/discussion/useGetDiscussion';
import type { Discussion } from '~/types/api/ticket';
import { useUserStore } from '~/stores/useUserStore';
import { Input } from '~/components/ui/input'; // Asumsi ada component Input
import { Textarea } from '~/components/ui/textarea'; // Asumsi ada component Textarea
import { useSendDiscussion } from '~/hooks/api/discussion/useSendDiscusstion';

// Definisi Hook Mutation (Sesuai request kamu)
export const useSendDiscussionMutation = () => {
    return useSendDiscussion();
};

export default function TicketChatPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    
    // API Hooks
    const ticket = useGetTicketDetail(id!);
    const chat = useGetDiscussion(id!);
    const sendMessageMutation = useSendDiscussion(); // Init mutation
    
    const { user } = useUserStore();
    
    // Local State untuk Input
    const [message, setMessage] = useState('');
    const [files, setFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const ticketDetail = ticket?.data;
    const technician = ticketDetail?.assignees.find((item: any) => item.role == 'teknisi');

    const checkSent = (msg: Discussion) => {
        return (parseInt(msg.user_id) == user?.id!);
    };

    // 1. Handle File Selection
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            // Validasi client side simple (optional)
            const validFiles = newFiles.filter(file => file.size <= 2048 * 1024); // Max 2MB sesuai validasi backend
            setFiles((prev) => [...prev, ...validFiles]);
        }
    };

    // 2. Remove File dari Preview
    const removeFile = (index: number) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    // 3. Handle Submit Message
    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();

        if (!message.trim() && files.length === 0) return;

        const formData = new FormData();
        formData.append('message', message);
        
        // Append attachments as array for Laravel (attachments[])
        files.forEach((file) => {
            formData.append('attachments[]', file);
        });

        sendMessageMutation.mutate(
            { id: id!, formData },
            {
                onSuccess: () => {
                    setMessage('');
                    setFiles([]);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                    chat.refetch(); // Refresh list chat setelah kirim
                },
                onError: (error) => {
                }
            }
        );
    };

    if (ticket.isPending) return null;

    return (
      <div className="font-[Instrument_Sans] max-w-3xl mx-auto p-4 space-y-6">
        {/* Header Section */}
        <div className="flex items-start justify-between border-b pb-4">
          <div className="flex gap-4">
            <div className="relative">
              <Avatar className="h-12 w-12 border border-gray-100">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad" />
                <AvatarFallback>TA</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-gray-900">
                  Technician {technician?.name}
                </h2>
              </div>
              <div className="text-sm text-gray-500 mt-1">
                <Link
                  to={`/my-ticket/${id}`}
                  className="text-blue-600 font-medium"
                >
                  {ticketDetail?.code}
                </Link>
                <span className="mx-2">•</span>
                {ticketDetail?.title}
              </div>
              {ticketDetail?.status == "closed" && (
                <p className="text-xs text-gray-400 mt-0.5">
                  Ticket close date:{" "}
                  {moment(ticketDetail.updated_at).format("MMM DD, HH:mm a")}
                </p>
              )}
            </div>
          </div>
          <Button
            variant="outline"
            className="bg-gray-50 text-gray-600 border-gray-200 h-9"
          >
            Details
          </Button>
        </div>

        {/* Chat Area */}
        <div className="border border-gray-200 rounded-xl p-6 bg-white min-h-[500px] flex flex-col justify-between">
          {/* Message List */}
          <div className="space-y-6 flex-1 overflow-y-auto max-h-[600px] mb-6">
            {chat.data?.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${checkSent(msg) ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] px-5 py-4 rounded-xl text-sm leading-relaxed ${checkSent(msg) ? "bg-[#0189C8] ml-auto text-white" : "bg-[#E5E7EB] text-[#1F2937]"}`}
                >
                  {msg.message && <p>{msg.message}</p>}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {msg.attachments.map((img, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-2 rounded-lg shadow-sm border border-gray-100"
                        >
                          <div className="aspect-video rounded overflow-hidden mb-2 bg-gray-200">
                            <img
                              src={`${import.meta.env.VITE_API_URL}/storage/${img.file_path}`}
                              alt={img.file_name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-[11px] text-gray-400 mt-1.5 px-1">
                  {moment(msg?.created_at).format("MMM DD YYYY, HH:mm a")}
                </span>
              </div>
            ))}
            {chat.data?.length === 0 && (
              <div className="text-center text-gray-400 py-10">
                Belum ada pesan diskusi.
              </div>
            )}
          </div>

          {/* Input Area (Hanya tampil jika ticket belum closed, optional) */}
          {ticketDetail?.status !== "closed" ? (
            <div className="mt-4 pt-4 border-t border-gray-100">
              {/* File Preview */}
              {files.length > 0 && (
                <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
                  {files.map((file, idx) => (
                    <div
                      key={idx}
                      className="relative group bg-gray-50 border border-gray-200 rounded-lg p-2 min-w-[100px] max-w-[150px]"
                    >
                      <button
                        onClick={() => removeFile(idx)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-sm hover:bg-red-600 z-10"
                      >
                        <X size={12} />
                      </button>
                      <div className="text-xs text-gray-600 truncate">
                        {file.name}
                      </div>
                      <div className="text-[10px] text-gray-400">
                        {(file.size / 1024).toFixed(0)} KB
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={handleSendMessage}
                className="flex gap-3 items-end"
              >
                {/* Attachment Button */}
                <div className="pb-1">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    multiple
                    accept="image/*,.pdf,.doc,.docx" // Sesuaikan kebutuhan
                    onChange={handleFileChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 shrink-0 text-gray-500"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={sendMessageMutation.isPending}
                  >
                    <Paperclip className="h-5 w-5" />
                  </Button>
                </div>

                {/* Text Input */}
                <div className="flex-1">
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tulis pesan..."
                    className="min-h-[44px] max-h-[120px] py-3 resize-none"
                    disabled={sendMessageMutation.isPending}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                  />
                </div>

                {/* Send Button */}
                <div className="pb-1">
                  <Button
                    type="submit"
                    className="h-10 w-10 p-0 bg-[#0189C8] hover:bg-[#017ab3]"
                    disabled={
                      sendMessageMutation.isPending ||
                      (!message && files.length === 0)
                    }
                  >
                    {sendMessageMutation.isPending ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Send className="h-5 w-5" />
                    )}
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center p-4 bg-gray-50 rounded-lg text-sm text-gray-500">
              Tiket ini sudah ditutup, Anda tidak dapat mengirim pesan lagi.
            </div>
          )}
        </div>

        {/* Rating Section */}
        {/* <Card className="bg-[#eef6ff] border-none shadow-none rounded-xl p-8 text-center">
                <h3 className="text-xl font-medium text-gray-800 mb-1">How was our service?</h3>
                <p className="text-gray-500 text-sm mb-6">Give a rating for technician Ahmad</p>
                <div className="flex justify-center gap-2 mb-8">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-8 h-8 fill-yellow-400 text-yellow-400 cursor-pointer hover:scale-110 transition-transform" />
                    ))}
                </div>
                <Button className="bg-[#0f3863] hover:bg-[#0a2745] text-white px-8 py-6 h-auto text-base rounded-lg w-full sm:w-auto min-w-[200px]">
                    Submit Rating
                </Button>
            </Card> */}
      </div>
    );
}