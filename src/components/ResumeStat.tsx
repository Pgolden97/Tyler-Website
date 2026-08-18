import { formatNumber } from "../lib/format";

type ResumeStatProps = {
  value: number | string;
  label: string;
  large?: boolean;
};

export function ResumeStat({ value, label, large = false }: ResumeStatProps) {
  const display = typeof value === "number" ? formatNumber(value) : value;
  return (
    <div className={large ? "resume-stat resume-stat-large" : "resume-stat"}>
      <span className="resume-stat-value">{display}</span>
      <span className="resume-stat-label">{label}</span>
    </div>
  );
}
