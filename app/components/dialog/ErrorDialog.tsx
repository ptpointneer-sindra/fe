import { XCircle } from "lucide-react"
import { Button } from "~/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from "~/components/ui/dialog"

// Definisikan props agar komponen ini reusable
interface ErrorDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: string;
    description?: string;
}

export function ErrorDialog({
    open,
    onOpenChange,
    title = "Sign In Failed", // Nilai default dari gambar
    description = "An error occurred while signing in. Please try again.", // Nilai default
}: ErrorDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md p-8 px-12 rounded-4xl font-[Instrument_Sans]"> {/* Dibuat lebih kecil dan padding lebih */}

                {/* 1. Ikon */}
                <div className="flex w-full justify-center">
                    <XCircle strokeWidth={0.5} className="h-24 w-24 text-red-600" />
                </div>

                {/* 2. Judul & Deskripsi (dibuat text-center) */}
                <DialogHeader className="text-center space-y-3">
                    <DialogTitle className="text-3xl text-center font-bold text-accent">{title}</DialogTitle>
                    <DialogDescription className="text-base text-center text-accent">
                        {description}
                    </DialogDescription>
                </DialogHeader>

                {/* 3. Tombol OK */}
                <DialogFooter className="sm:justify-center"> {/* Dibuat center */}
                    <DialogClose asChild>
                        <Button
                            type="button"
                            size={"lg"}
                            className="bg-[#0A4D8B] hover:bg-[#0A4D8B]/90" // Warna biru tua dari gambar
                        >
                            OK
                        </Button>
                    </DialogClose>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    )
}