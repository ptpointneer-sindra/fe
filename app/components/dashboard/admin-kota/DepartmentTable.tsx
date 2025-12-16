import React from 'react';
import { Eye, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

// Definisi tipe data untuk Department
interface Department {
    id: string;
    name: string;
    headName: string;
    headAvatar: string;
    category: 'Government' | 'Public Service' | 'Infrastructure' | string; // Bisa diperluas
    status: 'Active' | 'Inactive';
    created: string;
}

const DepartmentTable: React.FC = () => {
    const departments: Department[] = [
        {
            id: "HR-001",
            name: "Human Resources",
            headName: "John Smith",
            headAvatar: "https://i.pravatar.cc/150?u=1",
            category: "Government",
            status: "Active",
            created: "Jan 15, 2024"
        },
        {
            id: "ENV-002",
            name: "Environment",
            headName: "Sarah Johnson",
            headAvatar: "https://i.pravatar.cc/150?u=2",
            category: "Public Service",
            status: "Active",
            created: "Feb 3, 2024"
        },
        {
            id: "TRP-003",
            name: "Transportation",
            headName: "Mike Wilson",
            headAvatar: "https://i.pravatar.cc/150?u=3",
            category: "Infrastructure",
            status: "Inactive",
            created: "Mar 12, 2024"
        },
    ];

    const getStatusColor = (status: Department['status']): string => {
        return status === 'Active'
            ? 'bg-green-100 text-green-700'
            : 'bg-orange-100 text-orange-700';
    };

    const getCategoryColor = (category: string): string => {
        switch (category) {
            case 'Government': return 'bg-blue-100 text-blue-700';
            case 'Public Service': return 'bg-green-100 text-green-700';
            case 'Infrastructure': return 'bg-purple-100 text-purple-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Table Header Filters */}
            <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex gap-4">
                <select className="px-4 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
                <select className="px-4 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">All Categories</option>
                    <option value="Government">Government</option>
                    <option value="Public Service">Public Service</option>
                </select>
            </div>

            {/* Main Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-gray-500 text-sm border-b border-gray-100">
                            <th className="p-5 font-medium">Department</th>
                            <th className="p-5 font-medium">Head</th>
                            <th className="p-5 font-medium">Category</th>
                            <th className="p-5 font-medium">Status</th>
                            <th className="p-5 font-medium">Created</th>
                            <th className="p-5 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map((dept, idx) => (
                            <tr key={idx} className="hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                                <td className="p-5">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColor(dept.category).split(' ')[0]} bg-opacity-50`}>
                                            <span className="font-bold opacity-70">{dept.name[0]}</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">{dept.name}</p>
                                            <p className="text-xs text-gray-500">{dept.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <div className="flex items-center gap-3">
                                        <img src={dept.headAvatar} alt={dept.headName} className="w-8 h-8 rounded-full object-cover" />
                                        <span className="text-gray-700 font-medium">{dept.headName}</span>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(dept.category)}`}>
                                        {dept.category}
                                    </span>
                                </td>
                                <td className="p-5">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(dept.status)}`}>
                                        {dept.status}
                                    </span>
                                </td>
                                <td className="p-5 text-gray-600 text-sm">
                                    {dept.created}
                                </td>
                                <td className="p-5 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 hover:bg-blue-50 text-blue-600 rounded-md transition-colors">
                                            <Eye size={18} />
                                        </button>
                                        <button className="p-1.5 hover:bg-green-50 text-green-600 rounded-md transition-colors">
                                            <Edit2 size={18} />
                                        </button>
                                        <button className="p-1.5 hover:bg-red-50 text-red-600 rounded-md transition-colors">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="p-5 border-t border-gray-100 flex items-center justify-between">
                <p className="text-sm text-gray-500">Showing 1 to 10 of 24 departments</p>
                <div className="flex gap-2">
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-500">
                        <ChevronLeft size={16} />
                    </button>
                    <button className="px-3 py-1 bg-blue-900 text-white rounded-lg text-sm">1</button>
                    <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">2</button>
                    <button className="px-3 py-1 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">3</button>
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-500">
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DepartmentTable;