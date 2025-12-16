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
import { ChevronLeft, ChevronRight } from "lucide-react";
import moment from "moment";
import { useGetCalendar } from "~/hooks/api/calendar/useGetCalendar";

const eventColors = {
    scheduled: "#00AEEF",
    warning: "#F59E0B",
    overdue: "#EF4444",
    completed: "#22C55E",
};

export default function Calendar() {
    const [currentDate, setCurrentDate] = useState(moment());

    const calendarDetail = useGetCalendar(currentDate.month(), currentDate.year())

    const events = useMemo(() => {
        const list = calendarDetail?.data?.data; // <= langsung data
        if (!Array.isArray(list)) return {};

        const mapped: Record<string, string[]> = {};

        list.forEach(item => {
            const statuses: string[] = [];

            if (item.task) statuses.push("scheduled"); // task = scheduled
            if (item.warning) statuses.push("warning");
            if (item.overdue) statuses.push("overdue");
            if (item.completed) statuses.push("completed");

            if (statuses.length > 0) {
                mapped[item.date] = statuses;
            }
        });

        return mapped;
    }, [calendarDetail?.data?.data]);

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
                    className={`h-24 border rounded-md relative px-2 py-1 
                        ${!isCurrentMonth ? "bg-gray-50 text-gray-400" : "text-[#1D2939] font-medium"}
                        ${isToday ? "bg-[#00A8C51A] text-[#00A8C5] font-bold" : ""}
                    `}
                >
                    <span className="text-sm">{day.date()}</span>
                    {isToday && <p className="text-xs text-[#00A8C5]">Today</p>}

                    <div className="mt-2 flex gap-1 flex-wrap">
                        {/* @ts-ignore */}
                        {events[dateString]?.map((type: string, i: number) => (
                            <span
                                key={i}
                                className="w-2 h-2 rounded-full"
                                // @ts-ignore
                                style={{ backgroundColor: eventColors[type] }}
                            ></span>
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

            {/* Header */}
            <div className="flex flex-col lg:flex-row items-center justify-between mb-6">

                {/* Month & Year controller */}
                <div className="flex items-center gap-3">

                    {/* PREV */}
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                            setCurrentDate(currentDate.clone().subtract(1, "month"))
                        }
                    >
                        <ChevronLeft size={18} />
                    </Button>

                    {/* MONTH SELECT */}
                    <Select
                        value={currentDate.format("MM")}
                        onValueChange={(value) =>
                            setCurrentDate(currentDate.clone().month(parseInt(value) - 1))
                        }
                    >
                        <SelectTrigger className="w-[130px]">
                            <SelectValue placeholder="Month" />
                        </SelectTrigger>
                        <SelectContent>
                            {moment.months().map((month, idx) => (
                                <SelectItem
                                    key={idx}
                                    value={String(idx + 1).padStart(2, "0")}
                                >
                                    {month}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* YEAR SELECT */}
                    <Select
                        value={currentDate.format("YYYY")}
                        onValueChange={(value) =>
                            setCurrentDate(currentDate.clone().year(parseInt(value)))
                        }
                    >
                        <SelectTrigger className="w-[100px]">
                            <SelectValue placeholder="Year" />
                        </SelectTrigger>
                        <SelectContent>
                            {Array.from(
                                { length: 20 },
                                (_, i) => moment().year() - 10 + i
                            ).map((year) => (
                                <SelectItem key={year} value={String(year)}>
                                    {year}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* NEXT */}
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                            setCurrentDate(currentDate.clone().add(1, "month"))
                        }
                    >
                        <ChevronRight size={18} />
                    </Button>
                </div>

                {/* View Buttons */}
                <div className="flex gap-2 mt-4 lg:mt-0">
                    <Button variant="secondary">Month</Button>
                    <Button variant="ghost">Week</Button>
                    <Button variant="ghost">Day</Button>
                    <Button className="bg-[#0891B2] text-white hover:bg-[#06708D]">
                        Today
                    </Button>
                </div>
            </div>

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
                        ></span>
                        <span className="text-[#667085] text-sm capitalize">
                            {key.replace(/^\w/, (c) => c.toUpperCase())}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
