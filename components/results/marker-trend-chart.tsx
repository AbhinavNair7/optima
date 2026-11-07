"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceDot,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { MarkerSeries } from "@/lib/engine/trends";

type MarkerTrendChartProps = {
  series: MarkerSeries;
  unit: string;
  highlightTestId?: string;
};

type ChartPoint = {
  testId: string;
  date: string;
  value: number;
  ts: number;
};

function formatDate(value: string) {
  return format(new Date(`${value}T00:00:00`), "d MMM yyyy");
}

function formatShortDate(value: number) {
  return format(new Date(value), "MMM yy");
}

export function MarkerTrendChart({
  series,
  unit,
  highlightTestId,
}: MarkerTrendChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (series.points.length < 2) {
    return null;
  }

  const data: ChartPoint[] = series.points.map((point) => ({
    testId: point.testId,
    date: point.date,
    value: point.value,
    ts: new Date(`${point.date}T00:00:00`).getTime(),
  }));

  const values = data.map((point) => point.value);
  const { min: optMin, max: optMax } = series.optimum;
  const dataMin = Math.min(...values, optMin ?? Infinity);
  const dataMax = Math.max(...values, optMax ?? -Infinity);
  const padding = (dataMax - dataMin) * 0.15 || Math.max(Math.abs(dataMax) * 0.1, 1);
  const yMin = Math.max(0, dataMin - padding);
  const yMax = dataMax + padding;

  const bandMin = optMin ?? yMin;
  const bandMax = optMax ?? yMax;

  const highlight = data.find((point) => point.testId === highlightTestId);

  return (
    <div ref={containerRef} className="w-full" style={{ height: 120 }}>
      {width > 0 && (
        <LineChart width={width} height={120} data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <ReferenceArea
            y1={bandMin}
            y2={bandMax}
            fill="var(--status-optimal)"
            fillOpacity={0.14}
            stroke="var(--status-optimal)"
            strokeOpacity={0.3}
            ifOverflow="extendDomain"
          />
          <XAxis
            dataKey="ts"
            type="number"
            scale="time"
            domain={["dataMin", "dataMax"]}
            tickFormatter={formatShortDate}
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[yMin, yMax]}
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            width={40}
          />
          <Tooltip
            cursor={{ stroke: "var(--border)" }}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--card)",
              fontSize: 12,
            }}
            labelFormatter={(value) =>
              formatDate(new Date(Number(value)).toISOString().slice(0, 10))
            }
            formatter={(value) => [`${value} ${unit}`, "Value"]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--foreground)"
            strokeWidth={2}
            dot={{ r: 3, fill: "var(--foreground)" }}
            activeDot={{ r: 5 }}
            isAnimationActive
            animationDuration={400}
            animationEasing="ease-out"
          />
          {highlight ? (
            <ReferenceDot
              x={highlight.ts}
              y={highlight.value}
              r={6}
              fill="var(--foreground)"
              stroke="var(--background)"
              strokeWidth={2}
            />
          ) : null}
        </LineChart>
      )}
    </div>
  );
}
