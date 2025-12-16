import React from 'react';

type ColorVariant = 'blue' | 'yellow' | 'red' | 'green' | 'custom';

interface RFCSummaryCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  colorVariant: ColorVariant;
  className?: string;
}

const colorStyles: Record<ColorVariant, string> = {
  blue: 'bg-linear-to-r from-[#3B82F6] to-[#2563EB]',
  yellow: 'bg-linear-to-r from-[#EAB308] to-[#CA8A04]',
  red: 'bg-linear-to-r from-[#EF4444] to-[#DC2626]',
  green: 'bg-linear-to-r from-[#22C55E] to-[#16A34A]',
  custom: '',
};

const iconColor: Record<ColorVariant, string> = {
  blue: 'text-[#BFDBFE]',
  yellow: 'text-[#FEF08A]',
  red: 'text-[#FECACA]',
  green: 'text-[#BBF7D0]',
  custom: '',
}

const RFCSummaryCard: React.FC<RFCSummaryCardProps> = ({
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
      <div className="relative">
        <div className="text-sm text-[#DBEAFE] mb-2">{title}</div>
        <div className="text-3xl mb-1">{value}</div>
      </div>

      <div className={`absolute top-1/2 -translate-y-1/2 right-5 ${iconColor[colorVariant]}`}>
        {icon}
      </div>
    </div>
  );
};

export default RFCSummaryCard;