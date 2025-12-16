import { Check } from "~/components/animate-ui/icons/check";
import { AnimateIcon } from "~/components/animate-ui/icons/icon";
import { Button } from "~/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
} from "~/components/ui/dialog"
import { Spinner } from "~/components/ui/spinner";

interface ConfirmEscalateDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const ApprovalSuccessDialog = ({
    open,
    onOpenChange,
}: ConfirmEscalateDialogProps) => {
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
                        Ticket Escalated Successfully!
                    </h2>

                    <p className="text-sm text-[#4B5563] mt-3">
                        The ticket has been successfully escalated to
                        the higher support level.
                    </p>
                </div>

                {/* OK Button */}
                <div className="flex justify-center mt-10 mb-8 px-8">
                    <Button
                        onClick={() => onOpenChange(false)}
                        className="bg-[#013763] hover:bg-[#01497C] text-white rounded-lg px-10 py-2"
                    >
                        OK
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ApprovalSuccessDialog;
