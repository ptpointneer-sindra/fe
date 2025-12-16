import PageHeaderSection from "~/components/layout/PageHeaderSection"
import type { Route } from "./+types/guidebook";
import { Button } from "~/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "SINDRA - Privacy Policy" },
        { name: "description", content: "Servide Incident and Digital Response Application" },
    ];
}

const steps = [
    {
        number: 1,
        title: 'Buka Menu Helpdesk > Create Ticket',
        description: 'Arahkan ke modul Helpdesk, kemudian klik sub menu Create Ticket untuk memulai membuat laporan baru.',
    },
    {
        number: 2,
        title: 'Isi "Title Ticket"',
        description: 'Masukkan judul singkat yang menjelaskan inti permasalahan atau permintaan secara jelas.',
    },
    {
        number: 3,
        title: 'Isi "Problem Description"',
        description: 'Jelaskan kronologi, detail masalah yang terjadi, kapan terjadi, dan tindakan apa yang sudah dicoba.',
    },
    {
        number: 4,
        title: 'Pilih "Related Asset" (bila ada)',
        description: 'Pilih aset yang mengalami masalah (misal laptop, server, aplikasi) dari daftar pada inventory.',
    },
    {
        number: 5,
        title: 'Pilih "Instansi / OPD"',
        description: 'Pilih instansi atau unit kerja tempat pelapor berada.',
    },
    {
        number: 6,
        title: 'Upload File Pendukung (opsional)',
        description: 'Lampirkan bukti, screenshot, dokumen, log error, atau file lain untuk mempermudah tim support memahami kasus. (support format PDF, DOCX, JPG, PNG)',
    },
    {
        number: 7,
        title: 'Submit Ticket',
        description: 'Tekan tombol "Submit Ticket" untuk mengirimkan laporan ke sistem agar diproses oleh tim support.',
    },
];

const ClosedTicketPage = () => {
    return (
        <>
            <PageHeaderSection title="GUIDE BOOK" subtitle="Displays your submitted tickets that are still being processed" />
            <div className="min-h-screenflex items-center justify-center p-4 sm:p-6">
                <div className="w-full max-w-6xl mx-auto bg-white p-8 sm:p-12 rounded-xl shadow-lg">
                    <header className="text-center mb-10">
                        <h1 className="text-4xl font-bold text-gray-800">
                            Panduan Membuat Tiket Baru
                        </h1>
                        <p className="mt-2 text-md text-gray-600">
                            Langkah mengisi form laporan insiden atau permintaan layanan dengan benar
                        </p>
                    </header>

                    <main className="space-y-4">
                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="flex items-start gap-4 p-5 bg-gray-50/70 border border-gray-200 rounded-lg"
                            >
                                <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-gray-800 text-white font-bold text-sm">
                                    {step.number}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg text-gray-900">{step.title}</h3>
                                    <p className="mt-1 text-gray-600">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </main>

                    <footer className="mt-10 flex justify-center">
                        <Button size="lg" className="bg-blue-700 hover:bg-blue-800 text-base px-8 py-6" asChild>
                            <Link to="/help-desk/create-ticket">
                                Mulai Buat Tiket Sekarang
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </footer>
                </div>
            </div>
        </>
    )
}

export default ClosedTicketPage