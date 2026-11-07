import type { Optimum, ReferenceRange, Status } from "@/lib/types";
import { cn } from "@/lib/utils";

type RangeBarProps = {
  value: number | null;
  unit: string;
  optimum: Optimum;
  status: Status;
  referenceRange?: ReferenceRange;
  variant?: "compact" | "full";
};

function clampPercent(value: number) {
  return Math.max(0, Math.min(100, value));
}

function positionFor(value: number, min: number, max: number) {
  if (max <= min) return 0;
  return clampPercent(((value - min) / (max - min)) * 100);
}

function scaleFor({
  value,
  optimum,
  referenceRange,
}: Pick<RangeBarProps, "value" | "optimum" | "referenceRange">) {
  const points = [0];

  if (value !== null) points.push(value);
  if (optimum.min !== undefined) points.push(optimum.min);
  if (optimum.max !== undefined) points.push(optimum.max);
  if (referenceRange?.min !== null && referenceRange?.min !== undefined) {
    points.push(referenceRange.min);
  }
  if (referenceRange?.max !== null && referenceRange?.max !== undefined) {
    points.push(referenceRange.max);
  }

  const optimumMin = optimum.min;
  const optimumMax = optimum.max;

  if (optimumMin !== undefined && optimumMax !== undefined) {
    const width = Math.max(optimumMax - optimumMin, 1);
    points.push(optimumMin - width * 0.5, optimumMax + width * 0.5);
  } else if (optimumMax !== undefined) {
    points.push(optimumMax * 1.8);
  } else if (optimumMin !== undefined) {
    points.push(optimumMin * 1.5);
  }

  if (value !== null) {
    points.push(value * 1.15);
  }

  const max = Math.max(...points);
  return { min: 0, max: max > 0 ? max : 1 };
}

function formatValue(value: number) {
  if (Number.isInteger(value)) return value.toString();
  return value.toFixed(1).replace(/\.0$/, "");
}

const STATUS_DOT_CLASS: Record<Status, string> = {
  optimal: "bg-[var(--status-optimal)]",
  suboptimal: "bg-[var(--status-suboptimal)]",
  over: "bg-[var(--status-over)]",
  not_entered: "bg-muted-foreground/50",
};

export function RangeBar(props: RangeBarProps) {
  const { value, optimum, status, unit, variant = "full" } = props;
  const scale = scaleFor(props);
  const isCompact = variant === "compact";

  const optimumStart =
    optimum.min === undefined ? scale.min : Math.max(optimum.min, scale.min);
  const optimumEnd =
    optimum.max === undefined ? scale.max : Math.min(optimum.max, scale.max);
  const optimumLeft = positionFor(optimumStart, scale.min, scale.max);
  const optimumRight = positionFor(optimumEnd, scale.min, scale.max);

  const valuePosition =
    value === null ? null : positionFor(value, scale.min, scale.max);
  const isUnentered = status === "not_entered" || value === null;

  const ariaLabel = (() => {
    if (value === null) return "No value entered";
    const optimalRange =
      optimum.min !== undefined && optimum.max !== undefined
        ? `${formatValue(optimum.min)} to ${formatValue(optimum.max)} ${unit}`
        : optimum.max !== undefined
          ? `up to ${formatValue(optimum.max)} ${unit}`
          : optimum.min !== undefined
            ? `at least ${formatValue(optimum.min)} ${unit}`
            : null;
    const statusLabel = status.replace("_", " ");
    return optimalRange
      ? `Value ${formatValue(value)} ${unit}. ${statusLabel}. Optimal range ${optimalRange}.`
      : `Value ${formatValue(value)} ${unit}. ${statusLabel}.`;
  })();

  const trackHeight = isCompact ? "h-1.5" : "h-2";
  const dotSize = isCompact ? "size-2.5" : "size-4";

  return (
    <div
      className={cn("relative w-full", isCompact ? "py-1" : "pt-2 pb-7")}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Track container */}
      <div className={cn("relative", isCompact ? "h-2.5" : "h-4")}>
        {/* Base track — uses a darker tint than muted so it reads on any surface */}
        <div
          className={cn(
            "absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-full",
            trackHeight,
            isUnentered
              ? "border border-dashed border-foreground/20"
              : "bg-foreground/[0.10]",
          )}
        />

        {/* Optimal zone */}
        <div
          className={cn(
            "absolute top-1/2 -translate-y-1/2 rounded-full bg-[var(--status-optimal)]/30 ring-1 ring-inset ring-[var(--status-optimal)]/45",
            trackHeight,
          )}
          style={{
            left: `${optimumLeft}%`,
            width: `${Math.max(2, optimumRight - optimumLeft)}%`,
          }}
        />

        {/* Value dot — centered exactly on the value position */}
        {valuePosition !== null && (
          <div
            className="absolute top-1/2 -translate-y-1/2"
            style={{ left: `${valuePosition}%` }}
          >
            <div
              className={cn(
                "-translate-x-1/2 rounded-full border-2 border-card shadow-sm ring-1 ring-foreground/20",
                dotSize,
                STATUS_DOT_CLASS[status],
              )}
            />
          </div>
        )}
      </div>

      {/* Range labels (full variant). Each label has a tiny anchor tick down to the band edge. */}
      {!isCompact && (
        <div
          className={cn(
            "pointer-events-none relative mt-1 h-5",
            isUnentered && "invisible",
          )}
        >
          {optimum.min !== undefined && (
            <span
              className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${optimumLeft}%` }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-px bg-[var(--status-optimal)]/55"
              />
              <span className="mt-0.5 text-[10px] font-medium tabular-nums leading-none text-[var(--status-optimal-text)]">
                {formatValue(optimum.min)}
              </span>
            </span>
          )}
          {optimum.max !== undefined && (
            <span
              className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${optimumRight}%` }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-px bg-[var(--status-optimal)]/55"
              />
              <span className="mt-0.5 text-[10px] font-medium tabular-nums leading-none text-[var(--status-optimal-text)]">
                {formatValue(optimum.max)}
              </span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
