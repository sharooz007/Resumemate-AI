"use client";

interface ScoreBadgeProps {
  score?: number;
  label: string;
  className?: string;
}

export function ScoreBadge({ score, label, className = "" }: ScoreBadgeProps) {
  if (score === undefined || score === null) return null;

  let colorClass = "bg-red-100 text-red-800 border-red-200";
  let status = "Needs work";

  if (score >= 80) {
    colorClass = "bg-emerald-100 text-emerald-800 border-emerald-200";
    status = "Strong";
  } else if (score >= 60) {
    colorClass = "bg-amber-100 text-amber-800 border-amber-200";
    status = "Good, needs polish";
  }

  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${colorClass} ${className}`}>
      <span>{label}: <span className="font-semibold">{score}</span>/100</span>
      <span className="text-xs opacity-75">({status})</span>
    </div>
  );
}
