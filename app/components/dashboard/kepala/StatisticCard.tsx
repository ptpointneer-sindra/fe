import React from 'react';

type ColorVariant = 'blue' | 'yellow' | 'orange' | 'green' | 'custom';

interface StatCardProps {
    title: string;
    value: string;
    updatedText: string;
    icon: React.ReactNode;
    colorVariant: ColorVariant;
    className?: string;
}

const colorStyles: Record<ColorVariant, string> = {
    blue: 'bg-linear-to-br from-[#3B82F6] to-[#2563EB]',
    yellow: 'bg-linear-to-br from-[#EAB308] to-[#CA8A04]',
    orange: 'bg-linear-to-br from-[#F97316] to-[#EA580C]',
    green: 'bg-linear-to-br from-[#22C55E] to-[#16A34A]',
    custom: '',
};

const StatisticCard: React.FC<StatCardProps> = ({
    title,
    value,
    updatedText,
    icon,
    colorVariant,
    className
}) => {
    const bgColor = colorStyles[colorVariant];

    return (
        <div
            className={`relative ${bgColor} text-white p-5 rounded-xl shadow-lg overflow-hidden font-[Inter] ${className}`}
        >
            <div className="flex items-center mb-4">
                {icon}
                <div className="text-3xl mb-1 flex-1 text-center font-bold">{value}</div>
            </div>
            <div className="relative">
                <div className="font-medium mb-1">{title}</div>
                <div className="text-sm">{updatedText}</div>
            </div>
        </div>
    );
};

export default StatisticCard;