import React from 'react';

type ColorVariant = 'blue' | 'orange' | 'green' | 'custom';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    colorVariant: ColorVariant;
    className?: string;
}

const colorStyles: Record<ColorVariant, string> = {
    blue: 'bg-linear-to-r from-[#005BBB] to-[#00C6FF]',
    orange: 'bg-linear-to-b from-[#F59E0B] to-[#F97316]',
    green: 'bg-linear-to-r from-[#10B981] to-[#06B6D4]',
    custom: '',
};

const MiniTicketCard: React.FC<StatCardProps> = ({
    title,
    value,
    icon,
    colorVariant,
    className
}) => {
    const bgColor = colorStyles[colorVariant];

    return (
        <div
            className={`relative flex flex-row justify-center items-center ${bgColor} gap-4 text-white px-6 p-3 rounded-xl shadow-lg overflow-hidden font-[Instrument_Sans] ${className}`}
        >
            {icon}
            <span className='text-[#DBEAFE] flex-1 text-2xl'>{title}</span>
            <h1 className='text-white text-4xl'>{value}</h1>
        </div>
    );
};

export default MiniTicketCard;