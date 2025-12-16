import React, { useState } from 'react';
import PageHeaderSection from '~/components/layout/PageHeaderSection';
import { Card, CardContent } from '~/components/ui/card'; // Sesuaikan path import
import { Label } from '~/components/ui/label';
import { Input } from '~/components/ui/input';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Paperclip, MessageSquare, Download, ThumbsUp, File } from 'lucide-react';
import UserAssetDetailDialog from '~/components/dialog/UserAssetDetailDialog';
import { useGetTicketDetail } from '~/hooks/api/ticket/useGetTicketDetail';
import { useNavigate, useParams } from 'react-router';
import moment from 'moment';

export default function TicketDetailPage() {
    const [asset, setAsset] = useState(false)
    const navigate = useNavigate();
    const { id } = useParams();
    const ticket = useGetTicketDetail(id!);
    const ticketDetail = ticket?.data;
    const technician = ticketDetail?.assignees.find((item: any) => item.role == 'teknisi')
    const bcParent = ticketDetail?.status == "closed" ? [{ href: '/my-ticket?tab=closed', label: 'Closed Ticket' }] : [{ href: '/my-ticket?tab=open', label: 'Open Ticket' }]

    if (ticket.isPending)
        return null

    return (
        <>
            <PageHeaderSection
                parents={bcParent}
                title="Detail Ticket"
                subtitle="Displays your submitted tickets that are still being processed"
            />
            <UserAssetDetailDialog open={asset} onOpenChange={setAsset} />

            <div className="p-2 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 font-[Instrument_Sans]">

                <div className="lg:col-span-3 space-y-8">

                    <Card className="rounded-xl shadow-sm border border-gray-200">
                        <CardContent className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Ticket ID</Label>
                                    <Input readOnly value={ticketDetail.code} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Date Created</Label>
                                    <Input readOnly value={moment(ticketDetail.created_at).format("YYYY-MM-DD HH:mm:ss")} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Subject</Label>
                                    <Input readOnly value={ticketDetail.title} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Deadline</Label>
                                    <Input readOnly value={ticketDetail.deadline_at} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Creator / Reporter</Label>
                                    <Input readOnly value={ticketDetail.reporter.name} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Time Remaining</Label>
                                    <Input
                                        readOnly
                                        value={moment(ticketDetail.deadline_at).fromNow()}
                                        className="font-medium bg-white text-orange-500 h-12"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Category</Label>
                                    <Input readOnly value={ticketDetail.category.name} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal">Assigned Technician</Label>
                                    <Input readOnly value={technician?.name} className="font-medium bg-white h-12" />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal block mb-2">Priority</Label>
                                    <div className="h-12 flex items-center px-3 border rounded-md w-full bg-white">
                                        <Badge variant="secondary" className="bg-red-100 text-red-600 hover:bg-red-100 px-3 py-0.5 rounded-full font-normal">
                                            {ticketDetail.priority}
                                        </Badge>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal block">Related Asset</Label>
                                    <div className="flex items-center justify-end h-10">
                                        <Button variant="link" onClick={() => setAsset(true)} className="text-blue-600 hover:text-blue-700 p-0 font-normal">
                                            See Asset Details
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-gray-500 font-normal block mb-2">Status</Label>
                                    <div className="h-12 flex items-center px-3 border rounded-md w-full bg-white">
                                        <Badge variant="secondary" className="bg-red-100 text-red-600 hover:bg-red-100 px-3 py-0.5 rounded-full font-normal">
                                            {ticketDetail.status}
                                        </Badge>
                                    </div>
                                </div>

                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-xl shadow-sm border border-gray-200">
                        <CardContent className="p-8 space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-gray-800 mb-2">Description</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {ticketDetail.description}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <Button variant="link" className="text-blue-600 hover:text-blue-700 p-0 h-auto gap-2 font-normal">
                                    <Paperclip className="w-4 h-4" />
                                    See attached file
                                </Button>

                                {/* Image Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                    {ticketDetail?.attachments?.map((attachment: any, index: number) => (
                                        <div key={attachment.id} className="aspect-video rounded-lg overflow-hidden bg-gray-100 border border-gray-200 relative group cursor-pointer">

                                            <img
                                                src={`${import.meta.env.VITE_API_URL}/storage/${attachment.file_path}`}
                                                alt={`Evidence`}
                                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col sm:flex-row justify-end gap-4 pb-8">
                        {ticketDetail?.status == 'resolved' && (
                            <Button onClick={() => navigate(`/my-ticket/${ticketDetail?.id}/rate`)} className="bg-[#0f3863] hover:bg-[#0a2745] text-white px-6 py-5 rounded-lg gap-2">
                                <ThumbsUp className="w-4 h-4" />
                                Rate Service
                            </Button>
                        )}
                        <Button onClick={() => navigate(`/my-ticket/${ticketDetail?.id}/chat`)} className="bg-[#0f3863] hover:bg-[#0a2745] text-white px-6 py-5 rounded-lg gap-2">
                            <MessageSquare className="w-4 h-4" />
                            Contact Technicians
                        </Button>
                        {ticketDetail?.status == 'closed' && (
                            <Button onClick={() => navigate(`/my-ticket/${ticketDetail?.id}/reopen`)} className="bg-[#0f3863] hover:bg-[#0a2745] text-white px-6 py-5 rounded-lg gap-2">
                                <File className="w-4 h-4" />
                                Reopen Ticket
                            </Button>
                        )}
                        <Button className="bg-[#0f3863] hover:bg-[#0a2745] text-white px-6 py-5 rounded-lg gap-2">
                            <Download className="w-4 h-4" />
                            Download PDF
                        </Button>
                    </div>

                </div>
            </div>
        </>
    );
}