import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { AlertTriangle, Star } from "lucide-react";
import Chatbubble from "~/components/icons/Chatbubble";

interface BreachCardProps {
    ticketId: string;
    comment: string;
    variant: "green" | "blue" | "purple";
    rating: 1 | 2 | 3 | 4 | 5;
}

const bgColor = {
    blue: '#EFF6FF',
    green: '#F0FDF4',
    purple: '#FAF5FF'
}

const primaryColor = {
    green: '#4ADE80',
    blue: '#60A5FA',
    purple: '#C084FC'
}

export default function FeedbackCard({
    ticketId,
    comment,
    variant,
    rating
}: BreachCardProps) {
    return (
        <Card
            className="rounded-2xl shadow-sm border-l-4 border-t-0 border-b-0 border-r-0 px-4 py-4 font-[Instrument_Sans]"
            style={{
                borderColor: primaryColor[variant],
                backgroundColor: bgColor[variant],
            }}
        >
            <CardContent className="p-0 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-start justify-center gap-2">
                        <Chatbubble className="mt-1" style={{ color: primaryColor[variant] }} />
                        <div>
                            <p className="font text-[#111827] text-sm">{ticketId}</p>
                            <p className="text-[#4B5563] text-sm">{comment}</p>

                            <div className="flex flex-row items-center gap-1 mt-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        color="#FACC15"
                                        fill={i < rating ? "#FACC15" : "none"}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

