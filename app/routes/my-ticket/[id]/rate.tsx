import React, { useMemo, useState } from 'react';
import {
    CheckCircle,
    Ticket as Ticket2,
    ClipboardList,
    Award,
    MessageSquare,
    Send,
    Star,
    Lightbulb
} from 'lucide-react';
import PageHeaderSection from '~/components/layout/PageHeaderSection';
import { useNavigate, useParams } from 'react-router';
import { useGetTicketDetail } from '~/hooks/api/ticket/useGetTicketDetail';
import type { Ticket } from '~/types/api/ticket';
import moment from 'moment';
import { Button } from '~/components/ui/button';
import BigAlertDialog from '~/components/dialog/BigAlertDialog';
import { useSendFeedback } from '~/hooks/api/feedback/useSendFeedback';

// ⭐ Rating Input
const StarRatingInput = ({
    value,
    onChange,
    max = 5
}: {
    value: number;
    onChange: (val: number) => void;
    max?: number;
}) => {
    const [hoverValue, setHoverValue] = useState<number | null>(null);

    return (
        <div className="flex gap-1">
            {[...Array(max)].map((_, index) => {
                const ratingValue = index + 1;
                const isFilled = (hoverValue !== null ? hoverValue : value) >= ratingValue;

                return (
                    <Star
                        key={index}
                        className={`w-6 h-6 cursor-pointer transition-all duration-200 ${
                            isFilled ? "fill-yellow-400 text-yellow-400" : "text-slate-200"
                        } hover:scale-110`}
                        onMouseEnter={() => setHoverValue(ratingValue)}
                        onMouseLeave={() => setHoverValue(null)}
                        onClick={() => onChange(ratingValue)}
                    />
                );
            })}
        </div>
    );
};

// ⭐ Read-only display
const StarDisplay = ({ value, size = "w-6 h-6" }: { value: number, size?: string }) => {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
                const isFilled = Math.round(value) >= star;
                return (
                    <Star
                        key={star}
                        className={`${size} transition-colors ${
                            isFilled ? "fill-yellow-400 text-yellow-400" : "text-slate-200"
                        }`}
                    />
                );
            })}
        </div>
    );
};

const TicketSurveyPage = () => {
    const [ratings, setRatings] = useState({
        speed: 0,
        quality: 0,
        comm: 0
    });

    const [feedback, setFeedback] = useState("");
    const [success, setSuccess] = useState(false);

    const sendRating = useSendFeedback();

    const overallAverage = useMemo(() => {
        const total = ratings.speed + ratings.quality + ratings.comm;
        return (total / 3).toFixed(1);
    }, [ratings]);

    const handleRate = (key: 'speed' | 'quality' | 'comm', value: number) => {
        setRatings(prev => ({ ...prev, [key]: value }));
    };

    const navigate = useNavigate();
    const { id } = useParams();
    const ticket = useGetTicketDetail(id!);
    const ticketDetail = ticket?.data as Ticket;

    const technician = ticketDetail?.assignees?.find((item: any) => item.role === 'teknisi');

    if (ticket.isPending) return null;

    if (ticketDetail.status !== 'closed' && ticketDetail.status !== 'resolved')
        return navigate('/my-ticket?tab=closed');

    // ⭐ Submit handler → Kirim rating ke API
    const handleSubmit = () => {
        if (!id) return;

        sendRating.mutate(
            {
                id: id,
                rating: parseFloat(overallAverage),
                feedback: feedback || undefined
            },
            {
                onSuccess: () => setSuccess(true),
                onError: (err) => console.error(err)
            }
        );
    };

    return (
        <>
            <BigAlertDialog
                title='Survey Submitted!'
                description='Your survey has successfully submitted'
                confirmText='OK'
                open={success}
                onOpenChange={setSuccess}
            />

            <PageHeaderSection title="OPEN TICKET" subtitle="Displays your submitted tickets that are still being processed" />

            <div className="w-full max-w-6xl mx-auto p-4 md:p-8 font-['Instrument_Sans'] text-slate-800 space-y-6">

                {/* CARD: Ticket Summary */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow border border-slate-100">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-[#0EA5E9] rounded-xl text-white shadow-md shadow-blue-200">
                                <Ticket2 className="w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-900">Ticket Completed</h1>
                                <p className="text-slate-500 text-sm mt-1">
                                    This ticket has been successfully resolved. Please rate your service experience below.
                                </p>
                            </div>
                        </div>
                        <span className="mt-4 md:mt-0 px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-semibold flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" /> Done
                        </span>
                    </div>

                    <div className="bg-cyan-50/50 rounded-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 border border-cyan-100/50">
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase mb-1">Ticket ID</p>
                            <p className="text-slate-900 font-semibold">{ticketDetail.code}</p>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase mb-1">Category</p>
                            <p className="text-slate-900 font-semibold">{ticketDetail.category?.name}</p>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase mb-1">Technician</p>
                            <p className="text-slate-900 font-semibold">{technician?.name}</p>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase mb-1">Completion Date</p>
                            <p className="text-slate-900 font-semibold">
                                {moment(ticketDetail.updated_at).format("DD MMM YYYY")}
                            </p>
                        </div>
                    </div>
                </div>

                {/* CARD: Rating Aspects */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow border border-slate-100 flex flex-col justify-between">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-50 rounded-lg text-[#0EA5E9]">
                                <ClipboardList className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900">Evaluation Aspects</h2>
                        </div>

                        <div className="space-y-8">

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-700 font-medium">Response Speed</span>
                                </div>
                                <StarRatingInput value={ratings.speed} onChange={(val) => handleRate('speed', val)} />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-700 font-medium">Solution Quality</span>
                                </div>
                                <StarRatingInput value={ratings.quality} onChange={(val) => handleRate('quality', val)} />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-700 font-medium">Technician Communication</span>
                                </div>
                                <StarRatingInput value={ratings.comm} onChange={(val) => handleRate('comm', val)} />
                            </div>

                        </div>
                    </div>

                    {/* CARD: Overall */}
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow border border-slate-100 flex flex-col items-center justify-center text-center">
                        <div className="w-full flex items-center gap-3 mb-6 self-start">
                            <div className="p-2 bg-blue-50 rounded-lg text-[#0EA5E9]">
                                <Award className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900">Overall Rating</h2>
                        </div>

                        <StarDisplay value={parseFloat(overallAverage)} size="w-10 h-10" />

                        <p className="text-slate-500 text-sm mb-4">Click to rate your overall experience</p>

                        <div className="bg-blue-50/50 text-slate-900 font-bold text-2xl py-3 px-8 rounded-xl mb-8 border border-blue-100">
                            {overallAverage} <span className="text-slate-400 text-lg font-normal">/ 5.0</span>
                        </div>

                        <div className="w-full bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 text-left">
                            <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-amber-900 font-semibold text-sm">Your feedback matters!</p>
                                <p className="text-amber-700 text-xs mt-1">
                                    Help us improve our service quality by providing honest ratings.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CARD: Comments */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow border border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-50 rounded-lg text-[#0EA5E9]">
                            <MessageSquare className="w-5 h-5" />
                        </div>
                        <h2 className="text-lg font-bold text-slate-900">Comments & Suggestions</h2>
                    </div>

                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        maxLength={300}
                        className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:border-[#0EA5E9] focus:ring-2 focus:ring-blue-100 outline-none resize-none text-slate-700 placeholder:text-slate-400 transition-all"
                        placeholder="Please provide comments or suggestions for service improvement..."
                    ></textarea>

                    <div className="flex justify-between items-center mt-3 text-xs text-slate-400">
                        <span>Optional field - Your suggestions help us improve</span>
                        <span>{feedback.length} / 300</span>
                    </div>
                </div>

                {/* BUTTON SUBMIT */}
                <div className="flex justify-center pt-4 pb-8">
                    <Button
                        onClick={handleSubmit}
                        size="lg"
                        variant="secondary"
                        disabled={sendRating.isPending}
                        className="text-white px-8 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors shadow-lg shadow-slate-200"
                    >
                        {sendRating.isPending ? (
                            "Submitting..."
                        ) : (
                            <>
                                <Send className="w-4 h-4" />
                                Submit Survey
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </>
    );
};

export default TicketSurveyPage;
