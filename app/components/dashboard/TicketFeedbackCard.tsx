import { Star } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";
import type { Feedback } from "~/types/api/ticket";

export default function FeedbackCard({ rating, feedback }: Feedback) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <Card className="p-6 rounded-2xl shadow-md">
      <CardContent className="p-0 space-y-4">
        {/* Title */}
        <h2 className="text-xl font-semibold">User Feedback</h2>

        {/* Rating Section */}
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-semibold">{rating.toFixed(1)}</span>

            <div className="flex mt-1">
              {/* Full Stars */}
              {Array.from({ length: fullStars }).map((_, i) => (
                <Star key={`full-${i}`} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}

              {/* Half Star (if rating has decimal) */}
              {halfStar && (
                <Star
                  key="half"
                  className="w-5 h-5 text-yellow-400"
                  style={{ clipPath: "inset(0 50% 0 0)" }}
                />
              )}

              {/* Empty Stars */}
              {Array.from({ length: emptyStars }).map((_, i) => (
                <Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />
              ))}
            </div>

            <span className="text-sm text-gray-500">/ 5</span>
          </div>

          {/* Feedback Text */}
          <div className="bg-gray-50 p-4 rounded-lg text-gray-700 text-sm italic min-w-56">
            {feedback ? `"${feedback}"` : `"No feedback provided."`}
          </div>
        </div>

        {/* See Details */}
        <button className="text-blue-600 text-sm font-medium hover:underline">
          See Details
        </button>

        <hr />

        {/* SLA Met (static example) */}
        <div className="flex items-center gap-3 text-sm text-gray-700">
          <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full flex items-center gap-1">
            <span className="text-green-700">✔</span> SLA Met
          </span>
          <span>Resolved within 48 hours (SLA Target: 72 hours)</span>
        </div>
      </CardContent>
    </Card>
  );
}
