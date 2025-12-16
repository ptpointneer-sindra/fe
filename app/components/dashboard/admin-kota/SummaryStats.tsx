import React from 'react';
import { Building2, CheckCircle2, PauseCircle, PlusCircle, type LucideIcon } from 'lucide-react';

// Definisi tipe untuk props kartu
interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon; // Tipe khusus untuk ikon dari Lucide
  colorClass: string;
  bgClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, colorClass, bgClass }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
    </div>
    <div className={`p-3 rounded-lg ${bgClass}`}>
      <Icon className={`w-6 h-6 ${colorClass}`} />
    </div>
  </div>
);

const SummaryStats: React.FC = () => {
  const stats: StatCardProps[] = [
    {
      title: "Total Departments",
      value: "24",
      icon: Building2,
      colorClass: "text-blue-600",
      bgClass: "bg-blue-100"
    },
    {
      title: "Active Departments",
      value: "22",
      icon: CheckCircle2,
      colorClass: "text-green-600",
      bgClass: "bg-green-100"
    },
    {
      title: "Inactive Departments",
      value: "2",
      icon: PauseCircle,
      colorClass: "text-orange-600",
      bgClass: "bg-orange-100"
    },
    {
      title: "New This Month",
      value: "3",
      icon: PlusCircle,
      colorClass: "text-purple-600",
      bgClass: "bg-purple-100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}

export default SummaryStats;