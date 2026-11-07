"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

import { CalendarDays, Check, Search } from "lucide-react";

import { createTest, updateTest } from "@/lib/actions/tests";
import {
  CATEGORY_GROUP_CONFIG,
  CATEGORY_GROUP_ORDER,
  categoryToGroupId,
  type CategoryGroupId,
} from "@/lib/categories";
import { CLUSTER_CONFIG, CLUSTER_ORDER } from "@/lib/clusters";
import { cn } from "@/lib/utils";
import type { Cluster, Entry, Marker } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DatePicker } from "@/components/entry/date-picker";
import { MarkerRow } from "@/components/entry/marker-row";

type Panel = {
  id: string;
  name: string;
  markerIds: string[];
};

type EntryFormBaseProps = {
  markers: Marker[];
  panels: Panel[];
  defaultDate: string;
};

type EntryFormProps =
  | (EntryFormBaseProps & {
      mode?: "create";
      testId?: never;
      initialEntries?: never;
    })
  | (EntryFormBaseProps & {
      mode: "edit";
      testId: string;
      initialEntries: Entry[];
    });

type DraftEntry = {
  checked: boolean;
  value: string;
  unit: string;
  error?: string;
};

type ClusterFilter = "all" | Cluster;

const FILTER_OPTIONS: { value: ClusterFilter; label: string }[] = [
  { value: "all", label: "All" },
  ...CLUSTER_ORDER.map((cluster) => ({
    value: cluster,
    label: CLUSTER_CONFIG[cluster].displayName,
  })),
];

function getMarkerClusters(marker: Marker) {
  return marker.clusterTags.filter((cluster): cluster is Cluster =>
    CLUSTER_ORDER.includes(cluster as Cluster),
  );
}

function getInitialDraft(
  markers: Marker[],
  initialEntries: Entry[] = [],
): Record<string, DraftEntry> {
  const initialEntryByMarkerId = new Map(
    initialEntries.map((entry) => [entry.markerId, entry]),
  );

  return Object.fromEntries(
    markers.map((marker) => {
      const initialEntry = initialEntryByMarkerId.get(marker.id);

      return [
        marker.id,
        {
          checked: Boolean(initialEntry),
          value: initialEntry ? initialEntry.value.toString() : "",
          unit: initialEntry?.unit ?? marker.units.default,
        },
      ];
    }),
  );
}

function validateValue(value: string) {
  if (!value.trim()) {
    return "Enter a value.";
  }

  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    return "Numbers only. Max 2 decimals.";
  }

  return undefined;
}

export function EntryForm(props: EntryFormProps) {
  const router = useRouter();
  const {
    markers,
    panels,
    defaultDate,
    mode = "create",
  } = props;
  const [testDate, setTestDate] = useState(defaultDate);
  const [draft, setDraft] = useState(() =>
    getInitialDraft(markers, mode === "edit" ? props.initialEntries : []),
  );
  const [panelId, setPanelId] = useState("none");
  const [clusterFilter, setClusterFilter] = useState<ClusterFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [formError, setFormError] = useState<string | undefined>();
  const [isPending, startTransition] = useTransition();
  const isEditMode = mode === "edit";
  const submitLabel = isEditMode ? "Save changes" : "See results";

  const selectedPanel = useMemo(
    () => panels.find((panel) => panel.id === panelId),
    [panelId, panels],
  );

  const selectedPanelMarkerIds = useMemo(
    () => new Set(selectedPanel?.markerIds ?? []),
    [selectedPanel],
  );

  const markerGroups = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const sortedMarkers = [...markers].sort((first, second) =>
      first.name.localeCompare(second.name),
    );

    const clusterFilteredMarkers =
      clusterFilter === "all"
        ? sortedMarkers
        : sortedMarkers.filter((marker) =>
            marker.clusterTags.includes(clusterFilter),
          );

    const searchedMarkers = normalizedQuery
      ? clusterFilteredMarkers.filter((marker) => {
          const searchableText = [
            marker.name,
            marker.fullName,
            marker.category,
            marker.description,
          ]
            .join(" ")
            .toLowerCase();

          return searchableText.includes(normalizedQuery);
        })
      : clusterFilteredMarkers;

    const markersByGroup = new Map<CategoryGroupId, Marker[]>();
    for (const marker of searchedMarkers) {
      const groupId = categoryToGroupId(marker.category);
      const group = markersByGroup.get(groupId);
      if (group) {
        group.push(marker);
      } else {
        markersByGroup.set(groupId, [marker]);
      }
    }

    return CATEGORY_GROUP_ORDER.flatMap((groupId) => {
      const groupMarkers = markersByGroup.get(groupId);
      if (!groupMarkers) {
        return [];
      }

      return [
        {
          id: groupId,
          label: CATEGORY_GROUP_CONFIG[groupId].label,
          markers: groupMarkers,
        },
      ];
    });
  }, [clusterFilter, markers, searchQuery]);

  const totalVisible = markerGroups.reduce(
    (count, group) => count + group.markers.length,
    0,
  );

  const selectedCount = Object.values(draft).filter((entry) => entry.checked).length;
  const enteredCount = Object.values(draft).filter(
    (entry) => entry.checked && Boolean(entry.value.trim()),
  ).length;
  const invalidCount = Object.values(draft).filter(
    (entry) => entry.checked && Boolean(entry.error),
  ).length;

  const hasSubmittableValue = Object.values(draft).some(
    (entry) => entry.checked && !validateValue(entry.value),
  );

  function updateDraft(markerId: string, nextEntry: Partial<DraftEntry>) {
    setDraft((current) => ({
      ...current,
      [markerId]: {
        ...current[markerId],
        ...nextEntry,
      },
    }));
  }

  function handlePanelChange(nextPanelId: string | null) {
    const resolvedPanelId = nextPanelId ?? "none";
    const selectedPanel = panels.find((panel) => panel.id === resolvedPanelId);
    const selectedMarkerIds = new Set(selectedPanel?.markerIds ?? []);

    setPanelId(resolvedPanelId);
    setDraft((current) =>
      Object.fromEntries(
        markers.map((marker) => {
          const currentEntry = current[marker.id];
          const hasTypedValue = Boolean(currentEntry.value.trim());
          const nextChecked = selectedMarkerIds.has(marker.id) || hasTypedValue;

          return [
            marker.id,
            {
              ...currentEntry,
              checked: nextChecked,
              error:
                nextChecked && hasTypedValue
                  ? validateValue(currentEntry.value)
                  : undefined,
            },
          ];
        }),
      ),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextDraft = Object.fromEntries(
      markers.map((marker) => {
        const currentEntry = draft[marker.id];
        const nextError = currentEntry.checked
          ? validateValue(currentEntry.value)
          : undefined;

        return [
          marker.id,
          {
            ...currentEntry,
            error: nextError,
          },
        ];
      }),
    );
    const entries = markers
      .map((marker) => ({
        marker,
        entry: nextDraft[marker.id],
      }))
      .filter(({ entry }) => entry.checked && !entry.error)
      .map(({ marker, entry }) => ({
        markerId: marker.id,
        value: Number(entry.value),
        unit: entry.unit,
      }));

    setDraft(nextDraft);
    setFormError(undefined);

    if (entries.length === 0) {
      setFormError("Enter at least one marker value.");
      return;
    }

    startTransition(async () => {
      try {
        const result =
          props.mode === "edit"
            ? await updateTest(props.testId, testDate, entries)
            : await createTest(testDate, entries);

        if (result?.error) {
          setFormError(result.error);
          return;
        }

        if (result?.testId) {
          const nextPath =
            mode === "edit"
              ? `/tests/${result.testId}`
              : `/tests/${result.testId}?created=1`;

          router.replace(nextPath);
        }
      } catch {
        setFormError("Test could not be saved.");
      }
    });
  }

  return (
    <form className="pb-28 md:pb-0" onSubmit={handleSubmit}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-5 shadow-[var(--card-shadow)] md:p-6">
            <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
              <div className="space-y-3">
                <div className="space-y-1">
                  <h2 className="text-base font-semibold tracking-tight text-foreground">
                    Panel preset
                  </h2>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {isEditMode
                      ? "Use a panel to reset selected markers, or adjust rows manually."
                      : "Pick a panel to preselect common markers. You can still add or remove any row."}
                  </p>
                </div>
                <div
                  className="grid gap-2 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label="Panel preset"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={panelId === "none"}
                    onClick={() => handlePanelChange("none")}
                    className={cn(
                      "rounded-xl border p-3 text-left transition-colors",
                      panelId === "none"
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:bg-muted/40",
                    )}
                  >
                    <span className="block text-sm font-medium text-foreground">
                      Start blank
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      Choose markers manually
                    </span>
                  </button>
                  {panels.map((panel) => {
                    const isSelected = panelId === panel.id;

                    return (
                      <button
                        key={panel.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handlePanelChange(panel.id)}
                        className={cn(
                          "rounded-xl border p-3 text-left transition-colors",
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "border-border bg-card hover:bg-muted/40",
                        )}
                      >
                        <span className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {panel.name}
                          </span>
                          {isSelected ? (
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0 text-primary"
                            />
                          ) : null}
                        </span>
                        <span className="mt-1 block text-xs tabular-nums text-muted-foreground">
                          {panel.markerIds.length} markers
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="test-date"
                  className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  Test date
                </Label>
                <DatePicker value={testDate} onChange={setTestDate} />
                <Input id="test-date" type="hidden" value={testDate} required />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-4 shadow-[var(--card-shadow)] md:p-5">
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search markers"
                    className="h-11 bg-card pl-9"
                    aria-label="Search markers"
                  />
                </div>
                <div
                  className="flex flex-wrap gap-2 md:justify-end"
                  role="radiogroup"
                  aria-label="Cluster filter"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isActive = clusterFilter === option.value;

                    return (
                      <Button
                        key={option.value}
                        type="button"
                        variant={isActive ? "default" : "outline"}
                        size="sm"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => setClusterFilter(option.value)}
                        className="shrink-0"
                      >
                        {option.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>

            {totalVisible === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
                No markers match this search.
              </div>
            ) : (
              <>
                <p className="px-1 text-xs tabular-nums text-muted-foreground">
                  {totalVisible} shown
                </p>
                {markerGroups.map((group) => (
                  <div
                    key={group.id}
                    className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--card-shadow)]"
                  >
                    <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3 md:px-5">
                      <p className="text-sm font-medium text-foreground">
                        {group.label}
                      </p>
                      <p className="text-xs tabular-nums text-muted-foreground">
                        {group.markers.length}
                      </p>
                    </div>
                    <div className="divide-y divide-border/70">
                      {group.markers.map((marker) => (
                        <MarkerRow
                          key={marker.id}
                          marker={marker}
                          clusters={getMarkerClusters(marker)}
                          isPresetMarker={selectedPanelMarkerIds.has(marker.id)}
                          checked={draft[marker.id].checked}
                          value={draft[marker.id].value}
                          unit={draft[marker.id].unit}
                          error={draft[marker.id].error}
                          onCheckedChange={(checked) =>
                            updateDraft(marker.id, {
                              checked,
                              error: checked
                                ? validateValue(draft[marker.id].value)
                                : undefined,
                            })
                          }
                          onValueBlur={() =>
                            updateDraft(marker.id, {
                              error: validateValue(draft[marker.id].value),
                            })
                          }
                          onValueChange={(value) =>
                            updateDraft(marker.id, {
                              value,
                              error: draft[marker.id].error
                                ? validateValue(value)
                                : draft[marker.id].error,
                            })
                          }
                          onUnitChange={(unit) =>
                            updateDraft(marker.id, { unit })
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </section>
        </div>

        <aside className="hidden lg:block lg:self-stretch">
          <div className="sticky top-20 space-y-4 rounded-xl border border-border bg-card p-5 shadow-[var(--card-shadow)]">
            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                Summary
              </h2>
              <p className="text-sm text-muted-foreground">
                Add a value to save.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[var(--surface-sunken)] p-3">
                <p className="text-xs text-muted-foreground">Selected</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                  {selectedCount}
                </p>
              </div>
              <div className="rounded-lg bg-[var(--surface-sunken)] p-3">
                <p className="text-xs text-muted-foreground">Values</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
                  {enteredCount}
                </p>
              </div>
            </div>
            {invalidCount > 0 ? (
              <p className="text-sm text-destructive">
                {invalidCount}{" "}
                {invalidCount === 1 ? "marker is" : "markers are"} missing a
                valid value.
              </p>
            ) : null}
            {formError ? (
              <p className="text-sm text-destructive">{formError}</p>
            ) : null}
            <Button
              type="submit"
              className="w-full"
              disabled={!hasSubmittableValue || isPending}
            >
              {isPending ? "Saving" : submitLabel}
            </Button>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
        {formError ? (
          <p className="mb-2 text-sm text-destructive">{formError}</p>
        ) : null}
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">Selected / values</p>
            <p className="text-lg font-semibold tabular-nums text-foreground">
              {selectedCount} / {enteredCount}
            </p>
          </div>
          <Button
            type="submit"
            disabled={!hasSubmittableValue || isPending}
            className="min-w-32"
          >
            {isPending ? "Saving" : submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
