import { notFound, redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Entry } from "@/lib/types";

type TestRow = {
  id: string;
  test_date: string;
  created_at: string;
};

type TestEntryRow = {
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

export async function getTestWithEntries(testId: string) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const { data: test, error: testError } = await supabase
    .from("tests")
    .select("id,test_date,created_at")
    .eq("id", testId)
    .single();

  if (testError || !test) {
    notFound();
  }

  const { data: entries, error: entriesError } = await supabase
    .from("test_entries")
    .select("marker_id,value,unit")
    .eq("test_id", testId);

  if (entriesError || !entries) {
    notFound();
  }

  const { data: tests, error: testsError } = await supabase
    .from("tests")
    .select("id,test_date,created_at")
    .order("test_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (testsError || !tests) {
    throw new Error("Test history could not be loaded.");
  }

  const typedTests = tests as TestRow[];
  const currentTestIndex = typedTests.findIndex((item) => item.id === testId);
  const previousTest =
    currentTestIndex >= 0 ? typedTests[currentTestIndex + 1] : undefined;
  let previousEntries: Entry[] = [];

  if (previousTest) {
    const { data: previousEntryRows, error: previousEntriesError } =
      await supabase
        .from("test_entries")
        .select("marker_id,value,unit")
        .eq("test_id", previousTest.id);

    if (previousEntriesError || !previousEntryRows) {
      throw new Error("Previous marker values could not be loaded.");
    }

    previousEntries = (previousEntryRows as TestEntryRow[]).map(normaliseEntry);
  }

  return {
    test: test as TestRow,
    entries: (entries as TestEntryRow[]).map(normaliseEntry),
    testCount: typedTests.length,
    previousTest: previousTest
      ? {
          test: previousTest,
          entries: previousEntries,
        }
      : null,
    email: user.email ?? "Signed in",
  };
}
