import moment from "moment";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";

const invoices = [
  {
    no: "#TK-2024-001",
    title: "Cannot access email account",
    status: "In Progress",
    category: "Email & Communication",
    lastUpdated: "2 hours ago",
  },
  {
    no: "#TK-2024-002",
    title: "Software installation request",
    status: "In Progress",
    category: "Software & Applications",
    lastUpdated: "a day ago",
  },
  {
    no: "#TK-2024-003",
    title: "VPN connection issues",
    status: "In Progress",
    category: "Network & Connectivity",
    lastUpdated: "2 days ago",
  },
  {
    no: "#TK-2024-004",
    title: "Printer not working",
    status: "Hardware",
    category: "Email & Communication",
    lastUpdated: "3 days ago",
  },
  {
    no: "#TK-2024-005",
    title: "Password reset request",
    status: "In Progress",
    category: "Account & Access",
    lastUpdated: "a week ago",
  },
];

const TicketTable = (data: any) => {
  return (
    <div className="rounded-lg overflow-hidden border border-[#E5E7EB] w-full">
      <Table className="font-[Instrument_Sans]">
        <TableHeader className="bg-[#0189C826] font-medium text-xs">
          <TableRow>
            <TableHead className="w-[300px] p-4 text-center">
              Ticket Number
            </TableHead>
            <TableHead className="text-center">Title</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead className="text-center">Category</TableHead>
            <TableHead className="text-center">Last Updated</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody className="bg-[#0189C80D] font-[Inter] text-sm text-[#111827]">
          {data?.data?.map((item: any) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium p-4 text-center text-[#2563EB]">
                {item.code}
              </TableCell>
              <TableCell className="text-center">{item.title}</TableCell>
              <TableCell className="text-center">{item.status}</TableCell>
              <TableCell className="text-center text-[#4B5563]">
                {item.category.name}
              </TableCell>
              <TableCell className="text-center text-[#4B5563]">
                {moment(item.updated_at).format("YYYY-MM-DD HH:mm:ss")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default TicketTable;
