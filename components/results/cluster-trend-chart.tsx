"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CLUSTER_CONFIG } from "@/lib/clusters";
import type { ClusterTrendPoint } from "@/lib/engine/trends";
import type { Cluster } from "@/lib/types";

type ClusterTrendChartProps = {
  series: ClusterTrendPoint[];
  cluster: Cluster;
  highlightTestId?: string;
};

type ChartPoint = {
  testId: string;
  date: string;
  score: number;
  ts: number;
};

function formatDate(value: string) {
  return format(new Date(`${value}T00:00:00`), "d MMM yyyy");
}

function formatShortDate(value: number) {
  return format(new Date(value), "d MMM yy");
}

export function ClusterTrendChart({
  series,
  cluster,
  highlightTestId,
}: ClusterTrendChartProps) {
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

  const config = CLUSTER_CONFIG[cluster];
  const data: ChartPoint[] = series.flatMap((point) =>
    point.score === null
      ? []
      : [
          {
            testId: point.testId,
            date: point.date,
            score: point.score,
            ts: new Date(`${point.date}T00:00:00`).getTime(),
          },
        ],
  );

  const highlight = data.find((point) => point.testId === highlightTestId);
  const ticks =
    data.length > 1
      ? [data[0].ts, data[data.length - 1].ts]
      : data.length === 1
        ? [data[0].ts]
        : [];

  return (
    <div ref={containerRef} className="h-32 w-full">
      {width > 0 && (
        <LineChart width={width} height={128} data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="ts"
            type="number"
            scale="time"
            domain={["dataMin", "dataMax"]}
            ticks={ticks}
            interval={0}
            tick={(props) => {
              const { x, y, index, payload } = props as {
                x: number;
                y: number;
                index: number;
                payload: { value: number };
              };
              const isFirst = index === 0;
              const isLast = index === ticks.length - 1;
              const anchor = isFirst ? "start" : isLast ? "end" : "middle";
              return (
                <text
                  x={x}
                  y={y + 12}
                  textAnchor={anchor}
                  fontSize={11}
                  fill="var(--muted-foreground)"
                >
                  {formatShortDate(payload.value)}
                </text>
              );
            }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            width={32}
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
            formatter={(value) => [value ?? "—", "Score"]}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke={config.accentColor}
            strokeWidth={2}
            dot={{ r: 3, fill: config.accentColor, stroke: config.accentColor }}
            activeDot={{ r: 5 }}
            isAnimationActive
            animationDuration={400}
            animationEasing="ease-out"
          />
          {highlight && highlight.score !== null ? (
            <ReferenceDot
              x={highlight.ts}
              y={highlight.score}
              r={6}
              fill={config.accentColor}
              stroke="var(--background)"
              strokeWidth={2}
            />
          ) : null}
        </LineChart>
      )}
    </div>
  );
}
