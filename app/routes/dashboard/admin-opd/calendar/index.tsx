import moment from "moment"
import Calendar from "~/components/dashboard/kepala/Calendar"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { RfcTabs } from "../rfc"
import { RfcRow } from "~/components/dashboard/admin-opd/RFCRow";
import { useState } from "react";
import RfcCalendarRow from "~/components/dashboard/admin-opd/RfcCalendarRow";
import { Link } from "react-router";

const sampleRfcItems = [
    {
        title: "Network Security Enhancement",
        code: "RFC-2024-002",
        status: "Pending",
        submittedAt: "Jan 20, 2025",
        updatedAt: "Jan 20, 2025",
    },
    {
        title: "Database Migration to Cloud Infrastructure",
        code: "RFC-2024-001",
        status: "Approved",
        submittedAt: "Jan 15, 2025",
        updatedAt: "Jan 18, 2025",
    },
    {
        title: "Email Server Upgrade",
        code: "RFC-2024-003",
        status: "Done",
        submittedAt: "Jan 12, 2025",
        updatedAt: "Jan 22, 2025",
    },
    {
        title: "Legacy System Decommission",
        code: "RFC-2024-004",
        status: "Rejected",
        submittedAt: "Jan 10, 2025",
        updatedAt: "Jan 10, 2025",
    },
];

const RfcList = ({ items }: { items: any }) => {
    return (
        <div className="w-full space-y-4 p-4">
            {items.map((item: any) => (
                <RfcCalendarRow key={item.code} {...item} />
            ))}
        </div>
    );
};

const CalendarPage = () => {
    const [activeTab, setActiveTab] = useState("All RFCs");


    const filtered = sampleRfcItems.filter((item) => {
        if (activeTab === "All RFCs") return true;
        return item.status === activeTab;
    });

    return (
      <>
        <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
          Calendar
        </h1>
        <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
          Monitor and manage your technical support team
        </p>
        <div className="grid grid-cols-3 gap-8 mb-6">
          <div className="col-span-3 lg:col-span-2 order-2 lg:order-1">
            <Card>
              <Calendar />
            </Card>
          </div>
          <div className="flex flex-col col-span-3 lg:col-span-1 order-1 lg:order-2 gap-6">
            <Card className="font-[Poppins] bg-gradient-to-br from-[#004E8F] to-[#00A8C5] p-6 text-white">
              <h1 className="font-bold text-lg mb-4=">SLA Deadline Summary</h1>
              <div className="flex flex-col gap-3">
                <div className="flex flex-row gap-4 items-center">
                  <svg
                    width="16"
                    height="14"
                    viewBox="0 0 16 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.99885 0C8.4426 0 8.85197 0.234375 9.07697 0.61875L15.827 12.1187C16.0551 12.5062 16.0551 12.9844 15.8332 13.3719C15.6113 13.7594 15.1957 14 14.7488 14H1.24885C0.801972 14 0.386347 13.7594 0.164472 13.3719C-0.0574034 12.9844 -0.0542784 12.5031 0.170722 12.1187L6.92072 0.61875C7.14572 0.234375 7.5551 0 7.99885 0ZM7.99885 4C7.58322 4 7.24885 4.33437 7.24885 4.75V8.25C7.24885 8.66562 7.58322 9 7.99885 9C8.41447 9 8.74885 8.66562 8.74885 8.25V4.75C8.74885 4.33437 8.41447 4 7.99885 4ZM8.99885 11C8.99885 10.7348 8.89349 10.4804 8.70595 10.2929C8.51842 10.1054 8.26406 10 7.99885 10C7.73363 10 7.47928 10.1054 7.29174 10.2929C7.1042 10.4804 6.99885 10.7348 6.99885 11C6.99885 11.2652 7.1042 11.5196 7.29174 11.7071C7.47928 11.8946 7.73363 12 7.99885 12C8.26406 12 8.51842 11.8946 8.70595 11.7071C8.89349 11.5196 8.99885 11.2652 8.99885 11Z"
                      fill="#FDE047"
                    />
                  </svg>
                  <span className="flex-1 font-medium">Today</span>
                  <span className="py-1 px-2 bg-[#FFFFFF33] rounded-full font-bold text-sm">
                    3
                  </span>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8 0C10.1217 0 12.1566 0.842855 13.6569 2.34315C15.1571 3.84344 16 5.87827 16 8C16 10.1217 15.1571 12.1566 13.6569 13.6569C12.1566 15.1571 10.1217 16 8 16C5.87827 16 3.84344 15.1571 2.34315 13.6569C0.842855 12.1566 0 10.1217 0 8C0 5.87827 0.842855 3.84344 2.34315 2.34315C3.84344 0.842855 5.87827 0 8 0ZM7.25 3.75V8C7.25 8.25 7.375 8.48438 7.58437 8.625L10.5844 10.625C10.9281 10.8562 11.3938 10.7625 11.625 10.4156C11.8562 10.0687 11.7625 9.60625 11.4156 9.375L8.75 7.6V3.75C8.75 3.33437 8.41562 3 8 3C7.58437 3 7.25 3.33437 7.25 3.75Z"
                      fill="#FDBA74"
                    />
                  </svg>
                  <span className="flex-1 font-medium">1-6 Days</span>
                  <span className="py-1 px-2 bg-[#FFFFFF33] rounded-full font-bold text-sm">
                    7
                  </span>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <svg
                    width="14"
                    height="16"
                    viewBox="0 0 14 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clip-path="url(#clip0_2233_2997)">
                      <path
                        d="M4 0C4.55312 0 5 0.446875 5 1V2H9V1C9 0.446875 9.44687 0 10 0C10.5531 0 11 0.446875 11 1V2H12.5C13.3281 2 14 2.67188 14 3.5V5H0V3.5C0 2.67188 0.671875 2 1.5 2H3V1C3 0.446875 3.44688 0 4 0ZM0 6H14V14.5C14 15.3281 13.3281 16 12.5 16H1.5C0.671875 16 0 15.3281 0 14.5V6ZM2.5 8C2.225 8 2 8.225 2 8.5V10.5C2 10.775 2.225 11 2.5 11H11.5C11.775 11 12 10.775 12 10.5V8.5C12 8.225 11.775 8 11.5 8H2.5Z"
                        fill="#93C5FD"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_2233_2997">
                        <path d="M0 0H14V16H0V0Z" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="flex-1 font-medium">1-4 Weeks</span>
                  <span className="py-1 px-2 bg-[#FFFFFF33] rounded-full font-bold text-sm">
                    12
                  </span>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <svg
                    width="14"
                    height="16"
                    viewBox="0 0 14 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clip-path="url(#clip0_2233_3006)">
                      <path
                        d="M4 0C4.55312 0 5 0.446875 5 1V2H9V1C9 0.446875 9.44687 0 10 0C10.5531 0 11 0.446875 11 1V2H12.5C13.3281 2 14 2.67188 14 3.5V5H0V3.5C0 2.67188 0.671875 2 1.5 2H3V1C3 0.446875 3.44688 0 4 0ZM0 6H14V14.5C14 15.3281 13.3281 16 12.5 16H1.5C0.671875 16 0 15.3281 0 14.5V6ZM2 8.5V9.5C2 9.775 2.225 10 2.5 10H3.5C3.775 10 4 9.775 4 9.5V8.5C4 8.225 3.775 8 3.5 8H2.5C2.225 8 2 8.225 2 8.5ZM6 8.5V9.5C6 9.775 6.225 10 6.5 10H7.5C7.775 10 8 9.775 8 9.5V8.5C8 8.225 7.775 8 7.5 8H6.5C6.225 8 6 8.225 6 8.5ZM10.5 8C10.225 8 10 8.225 10 8.5V9.5C10 9.775 10.225 10 10.5 10H11.5C11.775 10 12 9.775 12 9.5V8.5C12 8.225 11.775 8 11.5 8H10.5ZM2 12.5V13.5C2 13.775 2.225 14 2.5 14H3.5C3.775 14 4 13.775 4 13.5V12.5C4 12.225 3.775 12 3.5 12H2.5C2.225 12 2 12.225 2 12.5ZM6.5 12C6.225 12 6 12.225 6 12.5V13.5C6 13.775 6.225 14 6.5 14H7.5C7.775 14 8 13.775 8 13.5V12.5C8 12.225 7.775 12 7.5 12H6.5ZM10 12.5V13.5C10 13.775 10.225 14 10.5 14H11.5C11.775 14 12 13.775 12 13.5V12.5C12 12.225 11.775 12 11.5 12H10.5C10.225 12 10 12.225 10 12.5Z"
                        fill="#86EFAC"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_2233_3006">
                        <path d="M0 0H14V16H0V0Z" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="flex-1 font-medium">1-12 Months</span>
                  <span className="py-1 px-2 bg-[#FFFFFF33] rounded-full font-bold text-sm">
                    25
                  </span>
                </div>
              </div>
            </Card>
            <Card className="font-[Inter] bg-white p-6">
              <h1 className="font-semibold text-[#111827] text-lg mb-4">
                SLA Performance
              </h1>
              <span className="text-sm text-[#6B7280]">This Month</span>
              <div className="flex flex-row w-full gap-4">
                <div className="flex flex-col justify-center items-center flex-1 bg-[#F0FDF4] p-4 rounded-lg">
                  <div className="inline-flex justify-center items-center gap-2 w-full">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 0C9.31371 0 12 2.68629 12 6C12 9.31371 9.31371 12 6 12C2.68629 12 0 9.31371 0 6C0 2.68629 2.68629 0 6 0Z"
                        fill="#36B37E"
                      />
                      <path
                        d="M6 0C9.31371 0 12 2.68629 12 6C12 9.31371 9.31371 12 6 12C2.68629 12 0 9.31371 0 6C0 2.68629 2.68629 0 6 0Z"
                        stroke="#E5E7EB"
                      />
                    </svg>
                    <p className="font-bold text-2xl text-[#36B37E]">87%</p>
                  </div>
                  <p className="text-[#4B5563] text-sm">On Time</p>
                  <p className="text-[#6B7280] text-xs">This Month</p>
                </div>
                <div className="flex flex-col justify-center items-center flex-1 bg-[#FEF2F2] p-4 rounded-lg">
                  <div className="inline-flex justify-center items-center gap-2 w-full">
                    <svg
                      width="16"
                      height="14"
                      viewBox="0 0 16 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7.99885 0C8.4426 0 8.85197 0.234375 9.07697 0.61875L15.827 12.1187C16.0551 12.5062 16.0551 12.9844 15.8332 13.3719C15.6113 13.7594 15.1957 14 14.7488 14H1.24885C0.801972 14 0.386347 13.7594 0.164472 13.3719C-0.0574034 12.9844 -0.0542784 12.5031 0.170722 12.1187L6.92072 0.61875C7.14572 0.234375 7.5551 0 7.99885 0ZM7.99885 4C7.58322 4 7.24885 4.33437 7.24885 4.75V8.25C7.24885 8.66562 7.58322 9 7.99885 9C8.41447 9 8.74885 8.66562 8.74885 8.25V4.75C8.74885 4.33437 8.41447 4 7.99885 4ZM8.99885 11C8.99885 10.7348 8.89349 10.4804 8.70595 10.2929C8.51842 10.1054 8.26406 10 7.99885 10C7.73363 10 7.47928 10.1054 7.29174 10.2929C7.1042 10.4804 6.99885 10.7348 6.99885 11C6.99885 11.2652 7.1042 11.5196 7.29174 11.7071C7.47928 11.8946 7.73363 12 7.99885 12C8.26406 12 8.51842 11.8946 8.70595 11.7071C8.89349 11.5196 8.99885 11.2652 8.99885 11Z"
                        fill="#DE350B"
                      />
                    </svg>
                    <p className="font-bold text-2xl text-[#DE350B]">87%</p>
                  </div>
                  <p className="text-[#4B5563] text-sm">Overdue</p>
                  <p className="text-[#6B7280] text-xs">Active Tasks</p>
                </div>
              </div>
              <Link
                to={"/dashboard/admin-opd/sla-monitoring"}
                className="text-[#004E8F] font-medium text-sm text-right"
              >
                View Full Report →
              </Link>
            </Card>
          </div>
        </div>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-[#1F2937] font-semibold">
              Today's SLA Tasks
            </CardTitle>
            <p className="text-sm text-[#4B5563] mt-1">
              {moment().format("MMM DD, YYYY")}
            </p>
          </CardHeader>
          <CardContent>
            <RfcTabs current={activeTab} onChange={setActiveTab} />
            <div className="mt-4">
              <RfcList items={filtered} />
            </div>
          </CardContent>
        </Card>
      </>
    );
}

export default CalendarPage