import { Check } from "lucide-react";
import { Button } from "~/components/ui/button"
import { Dialog, DialogContent } from "~/components/ui/dialog"

interface BigAlertDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmText: string;
    onOpenChange: (open: boolean) => void;
}

const BigAlertDialog = ({
    title,
    description,
    confirmText,
    open,
    onOpenChange,
}: BigAlertDialogProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="rounded-2xl p-0 sm:max-w-sm border-0 font-[Instrument_Sans]"
            >
                {/* Icon */}
                <div className="flex flex-col items-center justify-center pt-8">
                    <div className="w-16 h-16 bg-[#013763]/10 rounded-full flex items-center justify-center">
                        <div className="w-10 h-10 bg-[#013763] text-white rounded-full flex items-center justify-center text-xl">
                            <Check />
                        </div>
                    </div>
                </div>

                {/* Title */}
                <div className="text-center px-8 mt-6">
                    <h2 className="text-xl font-semibold text-[#013763]">
                        {title}
                    </h2>

                    <p className="text-sm text-[#4B5563] mt-3">
                        {description}
                    </p>
                </div>

                {/* OK Button */}
                <div className="flex justify-center mt-10 mb-8 px-8">
                    <Button
                        onClick={() => onOpenChange(false)}
                        className="bg-[#013763] hover:bg-[#01497C] text-white rounded-lg px-10 py-2"
                    >
                        {confirmText}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default BigAlertDialog;
