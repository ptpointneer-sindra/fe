import type { BaseResponse } from "~/types/api/base";
import type { Rfc } from "~/types/api/rfc";
import { client } from "../client";

type CalendarResponse = {
    success: boolean
    month: string
    year: string
    data: CalendarDay[]
}

type CalendaDetailResponse = {
    success: boolean
    month: string
    year: string
    data: CalendarDay[]
}

type CalendarDay = {
    "date": string,
    "task": boolean,
    "warning": boolean,
    "overdue": boolean,
    "completed": boolean
}

export const getCalendar = (month: number, year: number) =>
    client.get<CalendarResponse>('/api/calender', { params: { month, year } })
        .then(res => res.data);

export const getCalendarDetail = (date: string) =>
    client.get<BaseResponse<Rfc>>(`/api/calender/${date}`)
        .then(res => res.data);