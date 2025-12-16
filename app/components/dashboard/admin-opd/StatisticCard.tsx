import React from "react";

type ColorVariant = "blue" | "orange" | "green" | "red" | "purple" | "custom";

interface StatCardProps {
  title: string;
  value: string;
  difference: string;
  icon: React.ReactNode;
  colorVariant: ColorVariant;
  className?: string;
}
const colorStyles: Record<ColorVariant, string> = {
  blue: "bg-linear-to-b from-[#3B82F6] to-[#2563EB]",
  orange: "bg-linear-to-b from-[#F59E0B] to-[#F97316]",
  green: "bg-linear-to-br from-[#22C55E] to-[#16A34A]",
  purple: "bg-linear-to-br from-[#A78BFA] to-[#7C3AED]",
  red: "bg-linear-to-br from-[#F87171] to-[#DC2626]",
  custom: "",
};

const iconBgStyle = {
  blue: "bg-[#60A5FA4D]",
  orange: "bg-[#FBBF244D]",
  green: "bg-[#4ADE804D]",
  purple: "bg-[#C4B5FD4D]",
  red: "bg-[#FCA5A54D]",
  custom: "",
};

const StatisticCard: React.FC<StatCardProps> = ({
  title,
  value,
  difference,
  icon,
  colorVariant,
  className,
}) => {
  const bgColor = colorStyles[colorVariant];

  return (
    <div
      className={`relative flex flex-row justify-between items-center ${bgColor} text-white p-5 rounded-xl shadow-lg overflow-hidden font-[Instrument_Sans] ${className}`}
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-[#DBEAFE] font-semibold text-sm">{title}</h3>
        <h1 className="text-white text-3xl">{value}</h1>
        <span className="text-[#DBEAFE] text-sm">{difference}</span>
      </div>
      <div
        className={`flex justify-center items-center h-14 w-12 rounded-xl ${iconBgStyle[colorVariant]}`}
      >
        {icon}
      </div>
    </div>
  );
};

export default StatisticCard;
