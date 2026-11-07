import type { MarkerSeries } from "@/lib/engine/trends";

type MarkerSparklineProps = {
  series: MarkerSeries;
  width?: number;
  height?: number;
};

export function MarkerSparkline({
  series,
  width = 56,
  height = 16,
}: MarkerSparklineProps) {
  const values = series.points.map((p) => p.value);
  if (values.length < 2) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const padY = 2;

  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * width;
      const y = padY + (1 - (v - min) / range) * (height - padY * 2);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  const lastX = width;
  const lastY =
    padY + (1 - (values[values.length - 1] - min) / range) * (height - padY * 2);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      className="overflow-visible"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastX} cy={lastY} r="1.75" fill="currentColor" />
    </svg>
  );
}
