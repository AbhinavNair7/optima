"use client";

import { useState } from "react";

import { Check, ChevronDown, ChevronRight, Info } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CLUSTER_CONFIG } from "@/lib/clusters";
import { cn } from "@/lib/utils";
import type { Cluster, Marker } from "@/lib/types";

type MarkerRowProps = {
  marker: Marker;
  clusters: Cluster[];
  isPresetMarker: boolean;
  checked: boolean;
  value: string;
  unit: string;
  error?: string;
  onCheckedChange: (checked: boolean) => void;
  onValueChange: (value: string) => void;
  onUnitChange: (unit: string) => void;
  onValueBlur: () => void;
};

export function MarkerRow({
  marker,
  clusters,
  isPresetMarker,
  checked,
  value,
  unit,
  error,
  onCheckedChange,
  onValueChange,
  onUnitChange,
  onValueBlur,
}: MarkerRowProps) {
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
  const unitOptions = [marker.units.default, ...marker.units.alternates];
  const inputId = `${marker.id}-value`;
  const checkboxId = `${marker.id}-checked`;
  const descriptionId = `${marker.id}-description`;

  return (
    <div
      className={cn(
        "transition-colors",
        checked ? "bg-primary/5" : "bg-card hover:bg-muted/30",
      )}
    >
      <div className="grid gap-3 px-4 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:px-5">
        <div className="flex min-w-0 items-start gap-3">
          <div className="pt-0.5">
            <Checkbox
              id={checkboxId}
              checked={checked}
              onCheckedChange={onCheckedChange}
              aria-controls={inputId}
              className={cn(
                "border-muted-foreground/30",
                checked && "border-primary bg-primary text-primary-foreground",
              )}
            />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <Label
              htmlFor={checkboxId}
              className="flex cursor-pointer items-center gap-2 text-sm font-medium leading-5"
            >
              {checked ? (
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary"
                />
              ) : (
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              )}
              <span className="truncate">{marker.name}</span>
              {isPresetMarker ? (
                <Badge
                  className="h-5 shrink-0 border-primary/20 bg-primary/10 px-2 py-0 text-[11px] text-primary"
                  variant="outline"
                >
                  Preset
                </Badge>
              ) : null}
            </Label>
            <div className="flex flex-wrap items-center gap-1.5">
              {clusters.map((cluster) => (
                <Badge
                  key={cluster}
                  className={cn("h-5 border-0 px-2 py-0 text-[11px]", CLUSTER_CONFIG[cluster].pillClassName)}
                  variant="secondary"
                >
                  {CLUSTER_CONFIG[cluster].displayName}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 pl-8 md:pl-0">
          <div className="min-h-6 min-w-0">
            {checked && value ? (
              <p className="truncate text-sm font-semibold tabular-nums text-foreground md:text-right">
                {value}{" "}
                <span className="font-normal text-muted-foreground">
                  {unit}
                </span>
              </p>
            ) : checked ? (
              <p className="text-sm text-muted-foreground md:text-right">
                Value needed
              </p>
            ) : null}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-expanded={isDescriptionOpen}
            aria-controls={descriptionId}
            aria-label={
              isDescriptionOpen
                ? `Hide ${marker.name} description`
                : `Show ${marker.name} description`
            }
            onClick={() => setIsDescriptionOpen((current) => !current)}
          >
            <Info aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>

      {isDescriptionOpen ? (
        <p
          id={descriptionId}
          className="border-t border-border/70 px-4 py-3 text-sm leading-6 text-muted-foreground animate-in fade-in-0 slide-in-from-top-1 duration-200 md:px-5"
        >
          {marker.description}
        </p>
      ) : null}

      {checked ? (
        <div className="border-t border-border/70 bg-[var(--surface-elevated)] px-4 py-4 md:px-5">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_170px_auto] md:items-end">
            <div className="space-y-2">
              <Label htmlFor={inputId} className="text-xs text-muted-foreground">
                Value
              </Label>
              <Input
                id={inputId}
                inputMode="decimal"
                min="0"
                step="any"
                type="number"
                value={value}
                onBlur={onValueBlur}
                onChange={(event) => onValueChange(event.target.value)}
                aria-invalid={Boolean(error)}
                className={cn(
                  "h-11 bg-card text-base tabular-nums md:text-sm",
                  error &&
                    "border-[var(--status-over)]/60 focus-visible:ring-[var(--status-over)]/30",
                )}
                placeholder="Enter value"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Unit</Label>
              <Select
                value={unit}
                onValueChange={(nextUnit) =>
                  onUnitChange(nextUnit ?? marker.units.default)
                }
              >
                <SelectTrigger className="h-11 w-full bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {unitOptions.map((unitOption) => (
                    <SelectItem key={unitOption} value={unitOption}>
                      {unitOption}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="hidden h-11 items-center gap-2 rounded-lg bg-[var(--status-optimal-bg)] px-3 text-xs font-medium text-[var(--status-optimal-text)] md:flex">
              <Check aria-hidden="true" className="size-3.5" />
              Selected
            </div>
          </div>
          {error ? (
            <p className="mt-2 text-xs text-destructive">{error}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
