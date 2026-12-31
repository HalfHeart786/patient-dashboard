interface VitalCardProps {
  label: string;
  value?: number;
  unit: string;
  levels?: string;
  iconSrc: string;
  bgClass: string;
}

export default function VitalCard({
  label,
  value,
  unit,
  levels,
  iconSrc,
  bgClass,
}: VitalCardProps) {
  return (
    <div className={`${bgClass} rounded-xl p-5 flex flex-col items-center sm:items-start gap-3 shadow-sm`}>
      
      <img src={iconSrc} alt={label} className="w-12 h-12" />

      <div>
        <p className="text-sm font-semibold text-[#072635]">
          {label}
        </p>

        <p className="text-3xl font-extrabold text-[#072635] leading-none mt-1">
          {value ?? "–"}{" "}
          <span className="text-sm font-semibold text-gray-500">
            {unit}
          </span>
        </p>
      </div>

      <p className="text-sm font-semibold text-gray-500">
        {levels ?? ""}
      </p>
    </div>
  );
}