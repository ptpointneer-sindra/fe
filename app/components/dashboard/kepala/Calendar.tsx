"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectItem,
  SelectContent,
  SelectValue,
} from "~/components/ui/select";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import moment from "moment";
import { useGetCalendar } from "~/hooks/api/calendar/useGetCalendar";
import { useGetCalendarDetail } from "~/hooks/api/calendar/useGetCalendarDetail";

const eventColors = {
  scheduled: "#00AEEF",
  warning: "#F59E0B",
  overdue: "#EF4444",
  completed: "#22C55E",
};

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(moment());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calendar = useGetCalendar(currentDate.month(), currentDate.year());
  const calendarDetail = useGetCalendarDetail(selectedDate || "");
  const events = useMemo(() => {
    const list = calendar?.data?.data;
    if (!Array.isArray(list)) return {};

    const mapped: Record<string, string[]> = {};
    list.forEach((item) => {
      const statuses: string[] = [];
      if (item.task) statuses.push("scheduled");
      if (item.warning) statuses.push("warning");
      if (item.overdue) statuses.push("overdue");
      if (item.completed) statuses.push("completed");
      if (statuses.length > 0) mapped[item.date] = statuses;
    });
    return mapped;
  }, [calendar?.data?.data]);

  const renderDays = () => {
    const days = [];
    const startOfMonth = currentDate.clone().startOf("month");
    const endOfMonth = currentDate.clone().endOf("month");
    const calendarStart = startOfMonth.clone().startOf("week");
    const calendarEnd = endOfMonth.clone().endOf("week");

    let day = calendarStart.clone();

    while (day.isSameOrBefore(calendarEnd)) {
      const dateString = day.format("YYYY-MM-DD");
      const isToday = day.isSame(moment(), "day");
      const isCurrentMonth = day.month() === currentDate.month();

      days.push(
        <div
          key={dateString}
          className={`h-24 border rounded-md relative px-2 py-1 cursor-pointer
                        ${!isCurrentMonth ? "bg-gray-50 text-gray-400" : "text-[#1D2939] font-medium"}
                        ${isToday ? "bg-[#00A8C51A] text-[#00A8C5] font-bold" : ""}
                    `}
          onClick={() => {
            setSelectedDate(dateString);
            setIsModalOpen(true);
          }}
        >
          <span className="text-sm">{day.date()}</span>
          {isToday && <p className="text-xs text-[#00A8C5]">Today</p>}

          <div className="mt-2 flex gap-1 flex-wrap">
            {events[dateString]?.map((type: string, i: number) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: eventColors[type] }}
              />
            ))}
          </div>
        </div>
      );

      day.add(1, "day");
    }

    return days;
  };

  return (
    <div className="p-6 w-full font-[Poppins]">
      {/* Header dan kontrol bulan/tahun sama seperti sebelumnya */}
      {/* ... (sama seperti kode sebelumnya) */}

      {/* WEEK DAYS HEADER */}
      <div className="grid grid-cols-7 text-center text-gray-500 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-sm pb-2">
            {day}
          </div>
        ))}
      </div>

      {/* DAYS GRID */}
      <div className="grid grid-cols-7 gap-2">{renderDays()}</div>

      {/* LEGEND */}
      <div className="flex flex-row flex-wrap gap-8 mt-6 p-3 rounded-lg bg-[#F9FAFB] justify-center text-sm">
        {Object.entries(eventColors).map(([key, color]) => (
          <div key={key} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-[#667085] text-sm capitalize">
              {key.replace(/^\w/, (c) => c.toUpperCase())}
            </span>
          </div>
        ))}
      </div>

      {/* MODAL POPUP */}
      {isModalOpen && selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[500px] max-h-[80vh] overflow-y-auto p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              onClick={() => setIsModalOpen(false)}
            >
              <X />
            </button>
            <h3 className="text-lg font-semibold mb-2">
              Daily Activity — {moment(selectedDate).format("MMMM D, YYYY")}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              All scheduled tasks and SLA updates for this date
            </p>

            {/* LEGEND */}
            <div className="flex gap-3 text-sm mb-4">
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>{" "}
                Scheduled Task
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span> SLA
                Warning
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-orange-400"></span>{" "}
                Overdue
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>{" "}
                Completed
              </div>
            </div>

            {/* EVENTS */}
            {calendarDetail.data && (
              <div className="space-y-4">
                {[
                  {
                    key: "completed",
                    label: "Completed",
                    tickets: calendarDetail.data.data.completed_tickets,
                  },
                  {
                    key: "warning",
                    label: "SLA Warning",
                    tickets: calendarDetail.data.data.warning_tickets,
                  },
                  {
                    key: "overdue",
                    label: "Overdue",
                    tickets: calendarDetail.data.data.overdue_tickets,
                  },
                  {
                    key: "scheduled",
                    label: "Scheduled",
                    tickets: calendarDetail.data.data.task_tickets,
                  },
                ].map(({ key, label, tickets }) => {
                  if (!tickets || tickets.length === 0) return null;

                  const colorMap: Record<string, string> = {
                    scheduled: "bg-blue-50 border-blue-400",
                    warning: "bg-yellow-50 border-yellow-400",
                    overdue: "bg-orange-50 border-orange-400",
                    completed: "bg-green-50 border-green-400",
                  };

                  return (
                    <div key={key}>
                      <p
                        className={`font-semibold text-sm mb-1 text-${key === "scheduled" ? "blue" : key === "warning" ? "yellow" : key === "overdue" ? "orange" : "green"}-600`}
                      >
                        {label} ({tickets.length})
                      </p>
                      <div className="space-y-1">
                        {tickets.map((ev: any, idx: number) => (
                          <div
                            key={idx}
                            className={`border-l-4 p-2 rounded-md ${colorMap[key]}`}
                          >
                            <p className="text-sm font-medium">
                              {ev.resolved_at
                                ? `[${ev.resolved_at.split(" ")[1]}]`
                                : ""}{" "}
                              {ev.title}
                            </p>
                            <p className="text-xs text-gray-600">
                              {ev.assignees.map((a: any) => a.name).join(", ")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="mt-4 text-xs text-gray-400">
              All data automatically synced with SLA Monitoring.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
