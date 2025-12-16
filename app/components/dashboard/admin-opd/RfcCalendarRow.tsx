import { Card } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { ChevronRight } from "lucide-react"; 

interface RfcItem {
    title: string;
    code: string;
    status: 'Pending' | 'Approved' | 'Rejected' | 'Done';
    submittedAt: string;
    updatedAt: string;
}

const getStatusStyle = (status: RfcItem['status']) => {
    switch (status) {
        case 'Pending':
            return "bg-[#fff3cc] text-[#9c7d0d] hover:bg-[#fff3cc]/80"; 
        case 'Approved':
            return "bg-green-100 text-green-700 hover:bg-green-100/80";
        case 'Rejected':
            return "bg-red-100 text-red-700 hover:bg-red-100/80";
        case 'Done':
            return "bg-blue-100 text-blue-700 hover:bg-blue-100/80";
        default:
            return "bg-gray-100 text-gray-700 hover:bg-gray-100/80";
    }
}

const RfcCalendarRow: React.FC<RfcItem> = (props) => {
    const statusStyle = getStatusStyle(props.status);

    return (
        // Card panjang untuk satu baris RFC
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer">
            <div className="flex items-center justify-between p-4">
                
                {/* Konten Utama */}
                <div className="flex flex-col">
                    {/* Judul */}
                    <h3 className="text-base font-semibold text-gray-800 mb-1">
                        {props.title}
                    </h3>
                    
                    {/* Kode RFC */}
                    <p className="text-sm text-gray-500 mb-2">
                        {props.code}
                    </p>

                    {/* Badge Status dan Tanggal */}
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                        
                        {/* Status Badge */}
                        <Badge 
                            className={`h-6 text-xs font-semibold px-3 ${statusStyle}`}
                            variant="secondary"
                        >
                            {props.status}
                        </Badge>
                        
                        {/* Tanggal Submitted */}
                        <span>
                            Submitted: <span className="font-medium">{props.submittedAt}</span>
                        </span>
                        
                        {/* Tanggal Updated (Optional) */}
                        {props.submittedAt !== props.updatedAt && (
                            <span>
                                Updated: <span className="font-medium">{props.updatedAt}</span>
                            </span>
                        )}
                    </div>
                </div>

                {/* Panah Kanan */}
                <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
        </Card>
    );
}

export default RfcCalendarRow