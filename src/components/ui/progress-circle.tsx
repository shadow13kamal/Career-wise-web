import { cn } from "@/lib/utils";

type ProgressCircleProps = {
  value: number;
  className?: string;
};

export function ProgressCircle({ value, className }: ProgressCircleProps) {
  const circumference = 15.9155 * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  const isHighFit = value >= 80;

  return (
    <div className={cn("relative h-16 w-16", className)}>
      <svg className="h-full w-full" viewBox="0 0 36 36">
        <path
          className="text-gray-200"
          d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          strokeWidth="3"
        ></path>
        <path
          className={isHighFit ? "text-green-500" : "text-blue-500"}
          d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          strokeDasharray={`${value}, 100`}
          strokeLinecap="round"
          strokeWidth="3"
          transform="rotate(-90 18 18)"
        ></path>
      </svg>
      <span className={cn(
        "absolute inset-0 flex items-center justify-center text-sm font-bold",
        isHighFit ? "text-green-600" : "text-blue-600"
      )}>
        {value}%
      </span>
    </div>
  );
}
