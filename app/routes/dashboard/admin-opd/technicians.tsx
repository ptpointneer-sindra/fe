import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "~/components/ui/pagination";
import { Users, UserCheck, Clock, Plus, Edit, Eye, Trash2 } from "lucide-react";
import { useGetTeknisi } from "~/hooks/api/teknisi/useGetTeknisi";
import { useGetTeknisiCount } from "~/hooks/api/teknisi/useGetTeknisiCount";

export default function TechniciansManagement() {
  const [page, setPage] = useState(1);
  const data = useGetTeknisi({ paginate: 1, page: page });
  const count = useGetTeknisiCount();
  return (
    <>
      <div className="flex flex-col gap-6 font-[Instrument_Sans]">
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-blue-500 text-white shadow-lg">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-lg">Total Technicians</p>
                <h2 className="text-3xl font-bold">
                  {count?.data?.data?.total}
                </h2>
              </div>
              <Users size={42} />
            </CardContent>
          </Card>

          <Card className="bg-green-500 text-white shadow-lg">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-lg">Active Technicians</p>
                <h2 className="text-3xl font-bold">
                  {count?.data?.data?.active}
                </h2>
              </div>
              <UserCheck size={42} />
            </CardContent>
          </Card>

          <Card className="bg-orange-500 text-white shadow-lg">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-lg">On Duty</p>
                <h2 className="text-3xl font-bold">
                  {count?.data?.data?.onDuty}
                </h2>
              </div>
              <Clock size={42} />
            </CardContent>
          </Card>
        </div>

        {/* Technicians List */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Technicians List</CardTitle>
            {/* <Button className="flex items-center gap-2">
              <Plus size={18} /> Add Technicians
            </Button> */}
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Technician</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tickets</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data?.data?.data?.map((t: any) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{t.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{t.name}</p>
                          <p className="text-sm text-gray-500">ID: {t.id}</p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>{t.role}</TableCell>

                    <TableCell>
                      <Badge
                        className={`px-3 py-1 rounded-full ${
                          t.status === "available"
                            ? "bg-green-100 text-green-600"
                            : t.status === "busy"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-red-100 text-red-600"
                        }`}
                      >
                        {t.status}
                      </Badge>
                    </TableCell>

                    <TableCell>{t.quota} tickets</TableCell>

                    <TableCell>
                      <div className="flex gap-2 text-gray-600">
                        <Eye
                          className="cursor-pointer hover:text-blue-600"
                          size={18}
                        />
                        {/* <Edit
                          className="cursor-pointer hover:text-green-600"
                          size={18}
                        />
                        <Trash2
                          className="cursor-pointer hover:text-red-600"
                          size={18}
                        /> */}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Pagination */}
            <div className="mt-4 flex justify-center">
              <Pagination>
                <PaginationContent>
                  {/* Previous */}
                  <PaginationItem>
                    <PaginationLink
                      href="#"
                      onClick={() => page > 1 && setPage(page - 1)}
                    >
                      Previous
                    </PaginationLink>
                  </PaginationItem>

                  {/* Page Numbers */}
                  {Array.from({
                    length: data?.data?.data?.last_page || 1,
                  }).map((_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink
                        href="#"
                        isActive={page === i + 1}
                        onClick={() => setPage(i + 1)}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  {/* Next */}
                  <PaginationItem>
                    <PaginationLink
                      href="#"
                      onClick={() =>
                        page < (data?.data?.data?.last_page || 1) &&
                        setPage(page + 1)
                      }
                    >
                      Next
                    </PaginationLink>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Availability Status */}
          <Card>
            <CardHeader>
              <CardTitle>Availability Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  label: "Available",
                  count: count?.data?.data?.status?.available,
                  color: "green",
                },
                {
                  label: "Busy",
                  count: count?.data?.data?.status?.busy,
                  color: "yellow",
                },
                {
                  label: "Offline",
                  count: count?.data?.data?.status?.offline,
                  color: "red",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center p-3 rounded-lg border"
                >
                  <span className={`font-medium text-${s.color}-600`}>
                    {s.label}
                  </span>
                  <span className="text-lg font-semibold">{s.count}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Performance & History */}
          <Card>
            <CardHeader>
              <CardTitle>Performance & History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 border rounded-lg">
                <span>Total Tickets Resolved</span>
                <span className="font-bold text-xl">
                  {count?.data?.data?.performance?.ticketResolved}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 border rounded-lg">
                <span>Average Response Time</span>
                <span className="font-bold text-xl">
                  {" "}
                  {count?.data?.data?.performance?.avgResponse} hrs
                </span>
              </div>
              <div className="flex justify-between items-center p-3 border rounded-lg">
                <span>Customer Satisfaction</span>
                <span className="font-bold text-xl">
                  {count?.data?.data?.performance?.customerSatisfaction?.toFixed(
                    2
                  )}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
