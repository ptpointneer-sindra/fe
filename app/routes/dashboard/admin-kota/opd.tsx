import React from 'react';
import { Plus } from 'lucide-react';
import SummaryStats from '~/components/dashboard/admin-kota/SummaryStats';
import DepartmentTable from '~/components/dashboard/admin-kota/DepartmentTable';

const OPDManagement: React.FC = () => {
    return (
        <div className="font-[Instrument_Sans]">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">OPD Management</h1>
                    <p className="text-gray-500 mt-1">
                        Manage organizational departments, add new departments, and maintain up-to-date organizational structure
                    </p>
                </div>
                <button className="bg-blue-900 hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors shadow-sm">
                    <Plus size={18} />
                    <span>Add New OPD</span>
                </button>
            </div>

            {/* Components */}
            <SummaryStats />

            <DepartmentTable />
        </div>
    );
}

export default OPDManagement;