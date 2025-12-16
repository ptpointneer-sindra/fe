import React from 'react';
import { Skeleton } from '../ui/skeleton';

type ColorVariant = 'blue' | 'orange' | 'green' | 'custom';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    colorVariant: ColorVariant;
    className: string;
}

const colorStyles: Record<ColorVariant, string> = {
    blue: 'bg-linear-to-br from-[#3B82F6] to-[#2563EB]',
    orange: 'bg-linear-to-br from-[#F97316] to-[#EA580C]',
    green: 'bg-linear-to-br from-[#22C55E] to-[#16A34A]',
    custom: '',
};

const TicketCard: React.FC<StatCardProps> & {
    Skeleton: React.FC<{ className?: string }>;
} = ({ title, value, icon, colorVariant, className = "" }) => {
    const bgColor = colorStyles[colorVariant];

    return (
        <div
            className={`flex justify-between items-center relative ${bgColor} text-white p-5 rounded-xl shadow-lg overflow-hidden font-[Inter] ${className}`}
        >
            <div className="relative">
                <div className="text-3xl font-semibold mb-1">{value}</div>
                <div className="text-sm text-white mb-2">{title}</div>
            </div>

            <div className="absolute top-5 right-5 bg-white/80 p-3 rounded-lg">
                {icon}
            </div>
        </div>
    );
};

TicketCard.Skeleton = ({ className = "" }) => {
    return (
        <div
            className={`flex justify-between items-center relative bg-muted p-5 rounded-xl shadow-lg overflow-hidden font-[Inter] ${className}`}
        >
            <div className="space-y-2">
                <Skeleton className="h-8 w-32 bg-white/30" />
                <Skeleton className="h-4 w-24 bg-white/30" />
            </div>

            <div className="absolute top-5 right-5 bg-white/60 p-3 rounded-lg">
                <Skeleton className="h-7 w-7 rounded-md bg-black/20" />
            </div>
        </div>
    );
};

export default TicketCard;