import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogClose,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "~/components/ui/select";

interface TechnicianFormProps {
  open: boolean;
  technician?: any;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (
    fullName: string,
    email: string,
    position: string,
    id?: any
  ) => void;
}

const TechnicianFormDialog = ({
  open,
  technician,
  onOpenChange,
  onConfirm,
  isPending,
}: TechnicianFormProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");

  useEffect(() => {
    setFullName(technician?.fullName ?? "");
    setEmail(technician?.email ?? "");
    setPosition(technician?.position ?? "");
  }, [technician, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="rounded-xl sm:max-w-4xl border-0 p-0 font-[Instrument_Sans]"
      >
        <DialogHeader className="bg-[#013763] w-full text-white rounded-t-xl relative">
          <div className="flex flex-col items-center justify-center px-6 py-5 border-b">
            <h1 className="text-2xl font-medium">
              {technician ? "Form Edit Technician" : "Form Add Technician"}
            </h1>
            <p className="text-sm text-[#DBEAFE] mt-1">
              {technician
                ? "Update technician information"
                : "Add a new technician for handling tickets"}
            </p>
          </div>

          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 text-white">
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </DialogClose>
        </DialogHeader>

        <div className="w-full space-y-6 px-8 py-6 overflow-y-auto max-h-[calc(100dvh-200px)]">
          {/* Full Name */}
          <div className="space-y-2">
            <Label
              htmlFor="fullname"
              className="text-base font-semibold text-[#1F2937]"
            >
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              id="fullname"
              placeholder="Enter full name"
              className="p-3 h-auto text-[#6B7280]"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-base font-semibold text-[#1F2937]"
            >
              Email Address <span className="text-red-500">*</span>
            </Label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              placeholder="technician~company.com"
              className="p-3 h-auto text-[#6B7280]"
            />
          </div>

          {/* Position */}
          <div className="space-y-2">
            <Label
              htmlFor="position"
              className="text-base font-semibold text-[#1F2937]"
            >
              Position <span className="text-red-500">*</span>
            </Label>
            <Select value={position} onValueChange={setPosition}>
              <SelectTrigger className="w-full p-3 h-auto text-[#6B7280]">
                <SelectValue placeholder="Select position" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Senior IT Specialist">Senior IT Specialist</SelectItem>
                <SelectItem value="Network Administrator">Network Administrator</SelectItem>
                <SelectItem value="Hardware Specialist">Hardware Specialist</SelectItem>
                <SelectItem value="Software Specialist">Software Specialist</SelectItem>
                <SelectItem value="Application Support">Application Support</SelectItem>
                <SelectItem value="Server Maintenance">Server Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t px-8 py-4 flex justify-end gap-3">
          <Button
            disabled={isPending}
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="bg-[#F3F4F6] border-[#E5E7EB] text-[#374151] hover:text-black hover:bg-gray-50 rounded-lg px-6 py-2 w-36"
          >
            Cancel
          </Button>

          <Button
            disabled={isPending}
            onClick={() => onConfirm(fullName, email, position, technician?.id)}
            className="bg-[#013A63] hover:bg-[#01497C] text-white rounded-lg px-6 py-2 w-36"
          >
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TechnicianFormDialog;