import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Entry, TestRow, TestWithEntries } from "@/lib/types";

export type { TestRow, TestWithEntries };

type TestEntryRow = {
  test_id: string;
  marker_id: string;
  value: number | string;
  unit: string;
};

function normaliseEntry(entry: TestEntryRow): Entry {
  return {
    markerId: entry.marker_id,
    value:
      typeof entry.value === "number" ? entry.value : Number.parseFloat(entry.value),
    unit: entry.unit,
  };
}

export async function getAllTestsWithEntries(): Promise<{
  tests: TestWithEntries[];
  email: string;
}> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const { data: tests, error: testsError } = await supabase
    .from("tests")
    .select("id,test_date,created_at")
    .order("test_date", { ascending: true })
    .order("created_at", { ascending: true });

  if (testsError || !tests) {
    throw new Error("Tests could not be loaded.");
  }

  const typedTests = tests as TestRow[];
  const entriesByTestId = new Map<string, Entry[]>();

  if (typedTests.length > 0) {
    const { data: entries, error: entriesError } = await supabase
      .from("test_entries")
      .select("test_id,marker_id,value,unit")
      .in(
        "test_id",
        typedTests.map((test) => test.id),
      );

    if (entriesError || !entries) {
      throw new Error("Marker values could not be loaded.");
    }

    (entries as TestEntryRow[]).forEach((entry) => {
      entriesByTestId.set(entry.test_id, [
        ...(entriesByTestId.get(entry.test_id) ?? []),
        normaliseEntry(entry),
      ]);
    });
  }

  return {
    tests: typedTests.map((test) => ({
      test,
      entries: entriesByTestId.get(test.id) ?? [],
    })),
    email: user.email ?? "Signed in",
  };
}
