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
    isPending?: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
}

const ConfirmCancelEscalateDialog = ({
    open,
    isPending,
    onOpenChange,
    onConfirm,
}: ConfirmEscalateDialogProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="rounded-2xl p-0 sm:max-w-md border-0 font-[Instrument_Sans]"
            >
                {/* Icon Section */}
                <div className="flex flex-col items-center justify-center pt-8">
                    <div className="w-16 h-16 bg-[#013763] rounded-full flex items-center justify-center">
                        <div className="w-8 h-8 bg-white text-[#013763] rounded-full flex items-center justify-center text-xl">
                            <AnimateIcon animateOnView>
                                <Check size={24} />
                            </AnimateIcon>
                        </div>
                    </div>
                </div>

                {/* Title & Description */}
                <div className="text-center px-8 mt-6">
                    <h2 className="text-xl font-semibold text-[#1F2937]">
                        Are you sure want to reject this  Approval ?
                    </h2>
                    <p className="text-sm text-[#6B7280] mt-2">
                        This action will mark the Approval  as rejected and cannot be undone
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex justify-center gap-4 mt-8 mb-8 px-8">
                    <Button
                        disabled={isPending}
                        onClick={onConfirm}
                        size={"lg"}
                        className="bg-[#013763] hover:bg-[#01497C] text-white rounded-lg px-8 py-2"
                    >
                        {isPending ? <Spinner /> : "Yes"}
                    </Button>

                    <Button
                        disabled={isPending}
                        variant="outline"
                        size={"lg"}
                        onClick={() => onOpenChange(false)}
                        className="border-[#4F46E5] text-[#4F46E5] hover:bg-[#EEF2FF] rounded-lg px-8 py-2"
                    >
                        No
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ConfirmCancelEscalateDialog;
