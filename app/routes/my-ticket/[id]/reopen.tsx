import moment from 'moment';
import React, { useState, type SVGProps } from 'react';
import { useNavigate, useParams } from 'react-router';
import BigAlertDialog from '~/components/dialog/BigAlertDialog';
import ConfirmFormActionDialog from '~/components/dialog/ConfirmFormActionDialog';
import PageHeaderSection from '~/components/layout/PageHeaderSection';
import { useCreateReopen } from '~/hooks/api/reopen/useCreateReopen';
import { useGetTicketDetail } from '~/hooks/api/ticket/useGetTicketDetail';

const CloudArrowUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l-3 3m3-3l3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
    </svg>
);

const ArrowPathIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0 0v-4.992m0 0h-4.992" />
    </svg>
);


export default function ReopenTicket() {
    const navigate = useNavigate();
    const { id } = useParams();
    const ticket = useGetTicketDetail(id!);
    const ticketDetail = ticket?.data;
    const technician = ticketDetail?.assignees.find((item: any) => item.role == 'teknisi')
    const createReopen = useCreateReopen()

    const [reason, setReason] = useState('solution-didnt-work');
    const [detail, setDetail] = useState('');
    const [attachment, setAttachment] = useState<File | null>(null);

    const [confirm, setConfirm] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleSubmit = async () => {
        if (createReopen.isPending)
            return
        const formData = new FormData();
        formData.append("ticket_id", id!);
        formData.append("reason", reason);
        formData.append("detail", detail);
        formData.append("status", "pending");

        if (attachment) {
            formData.append("attachment", attachment);
        }

        createReopen.mutate(formData, {
            onSuccess: () => {
                setConfirm(false)
                setSuccess(true)
                setInterval(() => {
                    navigate("/my-ticket?tab=open");
                }, 3000)
            }
        });
    }


    if (ticket.isPending)
        return null

    return (
        <>
            <ConfirmFormActionDialog
                open={confirm}
                onOpenChange={setConfirm}
                title='Are you sure you want to reopen this ticket?'
                description='The ticket status will change to Reopen'
                confirmText='Yes'
                cancelText='No'
                onConfirm={handleSubmit}
                isPending={createReopen.isPending} />
            <BigAlertDialog
                title='Ticket Reopened Successfully!'
                description='Your ticket has successfully re-opened'
                confirmText='OK'
                open={success}
                onOpenChange={setSuccess} />
            <PageHeaderSection parents={[{ href: '/my-ticket?tab=closed', label: 'Closed Ticket' }]} title="Reopen Ticket" subtitle="Displays your submitted tickets that are still being processed" />
            <div className="p-2 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 font-[Instrument_Sans]">
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Ticket Information</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mb-4">
                            <div>
                                <label className="text-sm text-gray-500">Ticket Number</label>
                                <p className="text-sm font-medium text-gray-800">{ticketDetail?.code}</p>
                            </div>
                            <div>
                                <label className="text-sm text-gray-500">Category</label>
                                <p className="text-sm font-medium text-gray-800">{ticketDetail?.category?.name}</p>
                            </div>
                            <div>
                                <label className="text-sm text-gray-500">Technician</label>
                                <p className="text-sm font-medium text-gray-800">{technician.name}</p>
                            </div>
                            <div>
                                <label className="text-sm text-gray-500">Completion Date</label>
                                <p className="text-sm font-medium text-gray-800">{moment(ticketDetail?.updated_at).format("DD MMM YYYY")}</p>
                            </div>
                            <div>
                                <label className="text-sm text-gray-500">Status</label>
                                <p className="text-sm font-medium text-gray-800">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                        {ticketDetail?.status}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
                            <p className="text-sm text-gray-600">
                                This ticket was previously closed. Please provide details if the issue still persists or a new problem has appeared.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Reason for Reopening</h2>
                        <fieldset>
                            <legend className="sr-only">Pilih alasan</legend>
                            <div className="space-y-4">
                                {[
                                    { id: 'issue-persists', label: 'Issue Persists' },
                                    { id: 'new-symptoms', label: 'New Symptoms Appeared' },
                                    { id: 'solution-didnt-work', label: "Provided Solution Didn't Work" },
                                    { id: 'other-reason', label: 'Other Reason' },
                                ].map((option) => (
                                    <label key={option.id} htmlFor={option.id} className="flex items-center cursor-pointer">
                                        <input
                                            id={option.id}
                                            name="reopen-reason"
                                            type="radio"
                                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                            checked={reason === option.id}
                                            onChange={() => setReason(option.id)}
                                        />
                                        <span className="ml-3 block text-sm text-gray-700">{option.label}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Details</h2>
                        <textarea
                            rows={4}
                            value={detail}
                            onChange={(e) => setDetail(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="Please provide more details..."
                        ></textarea>
                    </div>

                </div>
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="text-base font-semibold text-gray-900">
                            File Attachment
                            <span className="text-sm text-gray-500 font-normal ml-2">(Optional)</span>
                        </h3>

                        <label
                            className="mt-4 flex justify-center items-center flex-col w-full h-40 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50/50 text-center cursor-pointer hover:border-blue-500 hover:bg-gray-50 transition-colors"
                        >
                            <CloudArrowUpIcon className="w-10 h-10 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600">
                                <span className="font-medium text-blue-600">Tap</span> or drag files here to upload
                            </p>
                            <p className="text-xs text-gray-500 mt-1">(PNG, JPG, PDF, DOC up to 10MB)</p>

                            <input
                                type="file"
                                className="hidden"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files.length > 0) {
                                        setAttachment(e.target.files[0]);
                                    }
                                }}
                            />
                        </label>

                        {attachment && (
                            <p className="text-xs text-green-700 mt-2">
                                Selected: {attachment.name}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setConfirm(true)}
                        className="w-full flex items-center justify-center px-4 py-3 bg-slate-800 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-slate-700"
                    >
                        <ArrowPathIcon className="w-5 h-5 mr-2" />
                        Reopen Ticket
                    </button>
                </div>

            </div>
        </>
    );
}