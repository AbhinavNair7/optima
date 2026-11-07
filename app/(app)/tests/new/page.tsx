import markersJson from "@/data/markers.json";
import panelsJson from "@/data/panels.json";
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { EntryForm } from "@/components/entry/entry-form";
import type { Marker } from "@/lib/types";

type Panel = {
  id: string;
  name: string;
  markerIds: string[];
};

const markersData = markersJson as { markers: Marker[] };
const panelsData = panelsJson as { panels: Panel[] };

function getTodayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export default async function NewTestPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10">
        <AppBreadcrumb
          items={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Add test" },
          ]}
        />
        <section className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Add test
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Enter the markers available from your blood test. Panel presets
            tick common markers first.
          </p>
        </section>
        <EntryForm
          defaultDate={getTodayIsoDate()}
          markers={markersData.markers}
          panels={panelsData.panels}
        />
    </main>
  );
}
