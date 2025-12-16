import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Check } from "lucide-react";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  ticketNumber: string;
  categoryName: string;
}

export default function CreateTicketSuccess({
  open,
  onClose,
  ticketNumber,
  categoryName,
}: SuccessModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm rounded-2xl font-[Instrument_Sans]">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
            <Check className="w-10 h-10 text-emerald-500" />
          </div>

          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              Ticket Berhasil Dikirim!
            </DialogTitle>
          </DialogHeader>

          <p className="text-gray-600 text-sm">
            Terima kasih telah mengirimkan tiket support. Tim kami akan segera
            merespons permintaan Anda.
          </p>

          <div className="bg-gray-100 w-full p-4 rounded-xl mt-5 text-left">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Nomor Tiket</span>
              <span className="font-semibold">{ticketNumber}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Kategori</span>
              <span className="font-semibold">{categoryName}</span>
            </div>
          </div>

          <div className="w-full text-left mt-6 space-y-3 text-sm">
            <p className="flex gap-2 items-start">
              📧 <span>Email konfirmasi telah dikirim ke alamat email Anda</span>
            </p>
            <p className="flex gap-2 items-start">
              🔔 <span>Anda akan menerima notifikasi saat ada update</span>
            </p>
            <p className="flex gap-2 items-start">
              🔄 <span>Pantau status tiket di halaman riwayat support</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-blue-900 text-white py-2 rounded-xl font-medium hover:bg-blue-800"
          >
            Tutup
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
