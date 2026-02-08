import { getMirageColor, getMirageLevel } from "@/types";

interface MirageScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const SIZES = {
  sm: "w-10 h-10 text-xs",
  md: "w-14 h-14 text-sm",
  lg: "w-20 h-20 text-lg",
};

const LABELS: Record<string, string> = {
  reliable: "Reliable",
  moderate: "Moderate",
  unreliable: "Unreliable",
};

export default function MirageScore({
  score,
  size = "md",
  showLabel = false,
}: MirageScoreProps) {
  const color = getMirageColor(score);
  const level = getMirageLevel(score);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`${SIZES[size]} rounded-full flex items-center justify-center font-bold border-2`}
        style={{
          borderColor: color,
          color,
          boxShadow: `0 0 12px ${color}20`,
        }}
      >
        {score}%
      </div>
      {showLabel && (
        <span className="text-xs font-semibold" style={{ color }}>
          {LABELS[level]}
        </span>
      )}
    </div>
  );
}
