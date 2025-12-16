import React from 'react';

type ColorVariant = 'blue' | 'orange' | 'green' | 'custom';

interface StatCardProps {
  title: string;
  value: string;
  changeText: string;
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

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  changeText,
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
        <div className="text-sm font-semibold text-[#DBEAFE] mb-2">{title}</div>
        <div className="text-3xl mb-1">{value}</div>
        <div className="text-sm text-[#DBEAFE]">{changeText}</div>
      </div>

      <div className="absolute top-5 right-5 bg-white/20 p-3 rounded-lg">
        {icon}
      </div>
    </div>
  );
};

export default StatCard;