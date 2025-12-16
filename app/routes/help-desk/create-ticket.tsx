import PageHeaderSection from "~/components/layout/PageHeaderSection";
import type { Route } from "./+types/create-ticket";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Textarea } from "~/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "~/components/ui/command";
import {
  HelpCircle,
  UploadCloud,
  Send,
  FileText,
  Image,
  File,
  X,
  ChevronsUpDown,
  ChevronDown,
  Check,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useGetActiveAsset } from "~/hooks/api/asset/getActiveAsset";
import { useState } from "react";
import { cn } from "~/lib/utils";
import { useGetInstansi } from "~/hooks/api/instansi/useGetInstansi";
import { useGetTicketCategory } from "~/hooks/api/ticket/useGetTicketCategory";
import { useCreateTicket } from "~/hooks/api/ticket/useCreateTicket";
import CreateTicketSuccess from "~/components/dialog/CreateTicketSuccessDialog";
import { useNavigate } from "react-router";
import { Spinner } from "~/components/ui/spinner";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SINDRA - Create Ticket" },
    {
      name: "description",
      content: "Servide Incident and Digital Response Application",
    },
  ];
}

const formSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Problem description is required."),
  category: z.string().min(1, "Category is required."),
  asset_uuid: z.string().min(1, "Related asset is required."),
  agency: z.string().min(1, "Agency / OPD is required."),
  file: z.instanceof(FileList).optional().or(z.null()).or(z.undefined()),
});

const CreateTicketPage = () => {
  const asset = useGetActiveAsset();
  const instansi = useGetInstansi();
  const ticketCategory = useGetTicketCategory();
  const [openSuccess, setOpenSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const navigate = useNavigate();

  // Mutasi
  const createTicket = useCreateTicket();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      asset_uuid: "",
      agency: "",
      file: undefined,
    },
  });

  const onSubmit = (values: any) => {
    const formData = new FormData();

    formData.append("asset_id", values.asset_uuid);
    formData.append("title", values.title);
    formData.append("ticket_category_id", values.category);
    formData.append("instansi_id", values.agency);

    if (values.description) {
      formData.append("description", values.description);
    }

    if (values.file && values.file.length > 0) {
      Array.from(values.file).forEach((file: File) => {
        formData.append("attachments[]", file);
      });
    }

    console.log("Values from zod", values);
    for (const [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }

    createTicket.mutate(formData, {
      onSuccess: (res: any) => {
        setTicketNumber(res.data.code);
        setCategoryName(res.data.category?.name);
        setOpenSuccess(true);
      },
    }); // ⬅️ ini yang benar
  };

  const handleRemoveFile = (indexToRemove: number) => {
    const currentFiles = form.getValues("file");
    if (!currentFiles) return;

    const newFileList = new DataTransfer();

    for (let i = 0; i < currentFiles.length; i++) {
      if (i !== indexToRemove) {
        newFileList.items.add(currentFiles[i]);
      }
    }

    form.setValue("file", newFileList.files as FileList, {
      shouldValidate: true,
    });
    form.trigger("file");
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith("image/")) {
      return Image;
    }
    if (
      mimeType.includes("pdf") ||
      mimeType.includes("word") ||
      mimeType.includes("text")
    ) {
      return FileText;
    }
    return File;
  };

  console.log("Instansi Data:", instansi.data);

  return (
    <>
      <PageHeaderSection
        title="CREATE NEW TICKET"
        subtitle="Submit a new incident report or service request"
      />
      <CreateTicketSuccess
        open={openSuccess}
        onClose={() => {
          (setOpenSuccess(false), navigate("/my-ticket"));
        }}
        ticketNumber={ticketNumber}
        categoryName={categoryName}
      />
      <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-[Instrument_Sans]">
        <Card className="max-w-6xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">
              Write Your Report
            </CardTitle>
            <CardDescription className="flex justify-center items-center gap-1.5">
              How to Create Incident Report Correctly
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button>
                      <HelpCircle className="h-4 w-4 text-gray-500" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Read our guide on ticket creation.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Title Ticket<span className="text-red-600">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="h-12"
                          placeholder="e.g., Server Room AC is Down"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Provide a short title that clearly describes your
                        problem.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Problem Description
                        <span className="text-red-600">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          className="h-12"
                          placeholder="Explain the problem in detail..."
                          rows={5}
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Explain the problem in detail, including the steps you
                        have already tried and when the problem occurs.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Category<span className="text-red-600">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger size="lg" className="w-full">
                            <SelectValue placeholder="Choose a Category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ticketCategory.data?.data.map(
                            (instansiItem: any) => (
                              <SelectItem
                                key={instansiItem.id}
                                value={String(instansiItem.id)}
                                className="h-12"
                              >
                                {instansiItem.name}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Select the category of the problem.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="asset_uuid"
                    render={({ field }) => {
                      const [open, setOpen] = useState(false);

                      return (
                        <FormItem>
                          <FormLabel>
                            Related Asset<span className="text-red-600">*</span>
                          </FormLabel>

                          <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <button
                                  type="button"
                                  role="combobox"
                                  aria-expanded={open}
                                  className={cn(
                                    "w-full flex items-center justify-between border rounded-md px-4 py-2 text-sm h-12",
                                    !field.value && "text-gray-400"
                                  )}
                                >
                                  {field.value
                                    ? asset.data?.data?.find(
                                        (item: any) =>
                                          String(item.id) === field.value
                                      )?.nama
                                    : "Choose an Asset"}
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                </button>
                              </FormControl>
                            </PopoverTrigger>

                            <PopoverContent className="w-full p-0">
                              <Command>
                                <CommandInput placeholder="Search asset..." />
                                <CommandEmpty>No asset found.</CommandEmpty>
                                <CommandGroup>
                                  {asset?.data?.data?.map((assetItem: any) => (
                                    <CommandItem
                                      key={assetItem.id}
                                      value={String(assetItem.id)}
                                      onSelect={() => {
                                        field.onChange(String(assetItem.id));
                                        setOpen(false);
                                      }}
                                    >
                                      <Check
                                        className={cn(
                                          "mr-2 h-4 w-4",
                                          field.value === String(assetItem.id)
                                            ? "opacity-100"
                                            : "opacity-0"
                                        )}
                                      />
                                      {assetItem.nama}
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </Command>
                            </PopoverContent>
                          </Popover>

                          <FormDescription>
                            Select the asset that is experiencing problems.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      );
                    }}
                  />

                  <FormField
                    control={form.control}
                    name="agency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Agency / OPD<span className="text-red-600">*</span>
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger size="lg" className="w-full">
                              <SelectValue placeholder="Select Agency" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {instansi.data?.data.map((instansiItem: any) => (
                              <SelectItem
                                key={instansiItem.id}
                                value={String(instansiItem.id)}
                                className="h-12"
                              >
                                {instansiItem.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Select the agency or department where you work.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="file"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>File Attachment</FormLabel>
                      <FormControl>
                        <label className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                          <div className="text-center">
                            <UploadCloud className="w-10 h-10 text-gray-400 mx-auto" />
                            <p className="mt-2 text-sm text-gray-600">
                              <span className="font-semibold text-blue-600">
                                Click to upload file
                              </span>
                              &nbsp;or drag & drop
                            </p>
                            <p className="text-xs text-gray-500">
                              Supports formats: PDF, DOCX, JPG, PNG (Max. 10MB
                              per file)
                            </p>
                          </div>
                          <Input
                            type="file"
                            className="hidden"
                            onChange={(e) => field.onChange(e.target.files)}
                            multiple
                          />
                        </label>
                      </FormControl>

                      {field.value && field.value.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {Array.from(field.value).map(
                            (file: File, index: number) => {
                              const IconComponent = getFileIcon(file.type);

                              return (
                                <div
                                  key={index}
                                  className="relative flex flex-col items-center justify-center p-3 border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow h-32"
                                >
                                  <Button
                                    type="button"
                                    onClick={() => handleRemoveFile(index)}
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-1 right-1 h-6 w-6 rounded-full bg-white/70 hover:bg-white text-red-500 hover:text-700 p-1 z-10"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>

                                  <div className="flex-grow flex flex-col items-center justify-center pt-2 overflow-hidden w-full">
                                    <IconComponent className="h-8 w-8 text-blue-500 mb-1" />
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <span className="text-xs font-medium text-gray-700 truncate w-full px-1 text-center mt-1">
                                            {file.name}
                                          </span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <p>{file.name}</p>
                                        </TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                    <span className="text-xs text-gray-500">
                                      ({(file.size / 1024 / 1024).toFixed(2)}{" "}
                                      MB)
                                    </span>
                                  </div>
                                </div>
                              );
                            }
                          )}
                        </div>
                      )}

                      <FormDescription>
                        Attach screenshots, documents, or other supporting files
                        that can help the support team understand the issue.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-center pt-4">
                  <Button
                    disabled={createTicket.isPending}
                    type="submit"
                    size="lg"
                    className="bg-blue-700 hover:bg-blue-800"
                  >
                    {createTicket.isPending ? (
                      <Spinner />
                    ) : (
                      <Send className="mr-2 h-4 w-4" />
                    )}
                    Submit Ticket
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default CreateTicketPage;
