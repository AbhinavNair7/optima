"use server";

import { revalidatePath } from "next/cache";

import markersJson from "@/data/markers.json";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Marker } from "@/lib/types";
import {
  hasAtMostTwoDecimals,
  validateDailyTestLimit,
  validatePlausibilityBounds,
  type TestValidationEntry,
} from "@/lib/utils/test-validation";

const markersData = markersJson as { markers: Marker[] };
const markerById = new Map(markersData.markers.map((marker) => [marker.id, marker]));

export type CreateTestEntry = TestValidationEntry;
export type UpdateTestEntry = TestValidationEntry;

function isIsoDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function validateEntry(entry: CreateTestEntry) {
  const marker = markerById.get(entry.markerId);

  if (!marker) {
    throw new Error("Unknown marker.");
  }

  if (!Number.isFinite(entry.value) || entry.value < 0) {
    throw new Error("Enter valid marker values.");
  }

  if (!hasAtMostTwoDecimals(entry.value)) {
    throw new Error("Use two decimals or fewer.");
  }

  const allowedUnits = [marker.units.default, ...marker.units.alternates];

  if (!allowedUnits.includes(entry.unit)) {
    throw new Error("Unknown unit.");
  }
}

function getStartOfTodayIso() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  return startOfToday.toISOString();
}

export type ActionResult =
  | { error: string; testId?: never }
  | { testId: string; error?: never }
  | undefined;

type AuthenticatedSupabase =
  | {
      ok: false;
      error: string;
    }
  | {
      ok: true;
      supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>;
      userId: string;
    };

async function getAuthenticatedSupabase(
  authError: string,
): Promise<AuthenticatedSupabase> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { ok: false, error: authError };
  }

  return {
    ok: true,
    supabase,
    userId: user.id,
  };
}

export async function createTest(
  testDate: string,
  entries: CreateTestEntry[],
): Promise<ActionResult> {
  if (!isIsoDate(testDate)) {
    return { error: "Enter a valid test date." };
  }

  if (entries.length === 0) {
    return { error: "Enter at least one marker." };
  }

  try {
    entries.forEach(validateEntry);
    validatePlausibilityBounds(entries);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Invalid entry." };
  }

  const auth = await getAuthenticatedSupabase("Sign in again to save this test.");

  if (!auth.ok) {
    return { error: auth.error };
  }

  const { supabase, userId } = auth;

  const { count: testsCreatedToday, error: countError } = await supabase
    .from("tests")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", getStartOfTodayIso());

  if (countError) {
    return { error: "Test could not be saved." };
  }

  try {
    validateDailyTestLimit(testsCreatedToday ?? 0);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Daily limit reached." };
  }

  const { data: test, error: testError } = await supabase
    .from("tests")
    .insert({
      user_id: userId,
      test_date: testDate,
    })
    .select("id")
    .single();

  if (testError || !test) {
    return { error: "Test could not be saved." };
  }

  const { error: entriesError } = await supabase.from("test_entries").insert(
    entries.map((entry) => ({
      test_id: test.id as string,
      marker_id: entry.markerId,
      value: entry.value,
      unit: entry.unit,
    })),
  );

  if (entriesError) {
    return { error: "Marker values could not be saved." };
  }

  const testId = test.id as string;

  revalidatePath("/dashboard");
  return { testId };
}

export async function updateTest(
  testId: string,
  testDate: string,
  entries: UpdateTestEntry[],
): Promise<ActionResult> {
  if (!isIsoDate(testDate)) {
    return { error: "Enter a valid test date." };
  }

  if (entries.length === 0) {
    return { error: "Enter at least one marker." };
  }

  try {
    entries.forEach(validateEntry);
    validatePlausibilityBounds(entries);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Invalid entry." };
  }

  const auth = await getAuthenticatedSupabase("Sign in again to save this test.");

  if (!auth.ok) {
    return { error: auth.error };
  }

  const { supabase, userId } = auth;

  const { data: test, error: ownershipError } = await supabase
    .from("tests")
    .select("id")
    .eq("id", testId)
    .eq("user_id", userId)
    .single();

  if (ownershipError || !test) {
    return { error: "Test could not be found." };
  }

  const { error } = await supabase.rpc("update_test_with_entries", {
    target_test_id: testId,
    next_test_date: testDate,
    next_entries: entries.map((entry) => ({
      marker_id: entry.markerId,
      value: entry.value,
      unit: entry.unit,
    })),
  });

  if (error) {
    return { error: "Test could not be updated." };
  }

  revalidatePath("/");
  revalidatePath(`/tests/${testId}`);
  revalidatePath(`/tests/${testId}/edit`);
  return { testId };
}

export async function deleteTest(testId: string): Promise<ActionResult> {
  const auth = await getAuthenticatedSupabase(
    "Sign in again to delete this test.",
  );

  if (!auth.ok) {
    return { error: auth.error };
  }

  const { supabase, userId } = auth;

  const { data: deletedTest, error } = await supabase
    .from("tests")
    .delete()
    .eq("id", testId)
    .eq("user_id", userId)
    .select("id")
    .maybeSingle();

  if (error) {
    return { error: "Test could not be deleted." };
  }

  if (!deletedTest) {
    return { error: "Test could not be found." };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/tests/${testId}`);
  return { testId };
}
