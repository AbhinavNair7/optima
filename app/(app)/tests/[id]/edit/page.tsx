import markersJson from "@/data/markers.json";
import panelsJson from "@/data/panels.json";
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { EntryForm } from "@/components/entry/entry-form";
import { getTestWithEntries } from "@/lib/results/test-data";
import type { Marker } from "@/lib/types";

type Panel = {
  id: string;
  name: string;
  markerIds: string[];
};

type EditTestPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const markersData = markersJson as { markers: Marker[] };
const panelsData = panelsJson as { panels: Panel[] };

export default async function EditTestPage({ params }: EditTestPageProps) {
  const { id } = await params;
  const { test, entries } = await getTestWithEntries(id);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10">
        <AppBreadcrumb
          items={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Results", href: `/tests/${id}` },
            { label: "Edit test" },
          ]}
        />
        <section className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Edit test
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Update the date, marker values, or units for this saved test.
          </p>
        </section>
        <EntryForm
          mode="edit"
          testId={test.id}
          defaultDate={test.test_date}
          initialEntries={entries}
          markers={markersData.markers}
          panels={panelsData.panels}
        />
    </main>
  );
}
