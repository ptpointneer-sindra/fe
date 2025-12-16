import React from 'react';

type ColorVariant = 'blue' | 'yellow' | 'red' | 'green' | 'custom';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    colorVariant: ColorVariant;
    className?: string;
}

const colorStyles: Record<ColorVariant, string> = {
    blue: 'bg-linear-to-b from-[#3B82F6] to-[#2563EB]',
    yellow: 'bg-linear-to-b from-[#EAB308] to-[#CA8A04]',
    red: 'bg-linear-to-b from-[#EF4444] to-[#DC2626]',
    green: 'bg-linear-to-b from-[#22C55E] to-[#16A34A]',
    custom: '',
};

const iconBg: Record<ColorVariant, string> = {
    blue: 'bg-[#DBEAFE] text-[#2563EB]',
    yellow: 'bg-[#FEF3C7] text-[#D97706]',
    red: 'bg-[#FEE2E2] text-[#DC2626]',
    green: 'bg-[#DCFCE7] text-[#16A34A]',
    custom: '',
};

const SLASummaryCard: React.FC<StatCardProps> = ({
    title,
    value,
    icon,
    colorVariant,
    className
}) => {
    const bgColor = colorStyles[colorVariant];

    return (
        <div
            className={`relative ${bgColor} text-white p-5 rounded-xl shadow-lg overflow-hidden font-[Instrument_Sans] ${className}`}
        >
            <div className="flex items-start mb-4">
                <div className={`flex justify-center items-center w-12 h-12 rounded-2xl ${iconBg[colorVariant]}`}>
                    {icon}
                </div>
                {/* <div className="text-3xl mb-1 flex-1 text-center font-bold">{value}</div> */}
            </div>
            <div className="relative">
                <div className="text-2xl mb-1">{value}</div>
                <div className="text-sm">{title}</div>
            </div>
        </div>
    );
};

export default SLASummaryCard;