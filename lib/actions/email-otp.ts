"use server";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";

const RATE_LIMIT_ERROR = "over_email_send_rate_limit";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_PATTERN = /^\d{6}$/;

type AuthErrorShape = {
  code?: string;
  message: string;
  status?: number;
};

export type SendEmailOtpState = {
  email: string;
  message?: string;
  status: "idle" | "sent" | "error";
};

export type VerifyEmailOtpState = {
  email: string;
  message?: string;
  status: "idle" | "error";
};

function normalizeEmail(formData: FormData) {
  return String(formData.get("email") ?? "").trim().toLowerCase();
}

function normalizeToken(formData: FormData) {
  return String(formData.get("token") ?? "").trim();
}

function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email);
}

function isEmailRateLimitError(error: AuthErrorShape) {
  return (
    error.status === 429 ||
    error.code === RATE_LIMIT_ERROR ||
    error.message.toLowerCase().includes(RATE_LIMIT_ERROR)
  );
}

function isInvalidOtpError(error: AuthErrorShape) {
  const message = error.message.toLowerCase();

  return (
    error.status === 401 ||
    error.status === 403 ||
    message.includes("expired") ||
    message.includes("invalid") ||
    message.includes("otp")
  );
}

export async function sendEmailOtp(
  previousState: SendEmailOtpState,
  formData: FormData,
): Promise<SendEmailOtpState> {
  const email = normalizeEmail(formData);

  if (!isValidEmail(email)) {
    return {
      email,
      message: "Enter a valid email.",
      status: "error",
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithOtp({ email });

  if (error) {
    console.error("signInWithOtp:", error.message);

    return {
      email,
      message: isEmailRateLimitError(error)
        ? "Too many attempts. Wait a few minutes and try again."
        : "Code could not be sent. Try again.",
      status: previousState.status === "sent" ? "sent" : "error",
    };
  }

  return {
    email,
    status: "sent",
  };
}

export async function verifyEmailOtp(
  _previousState: VerifyEmailOtpState,
  formData: FormData,
): Promise<VerifyEmailOtpState> {
  const email = normalizeEmail(formData);
  const token = normalizeToken(formData);

  if (!isValidEmail(email)) {
    return {
      email,
      message: "Enter a valid email.",
      status: "error",
    };
  }

  if (!OTP_PATTERN.test(token)) {
    return {
      email,
      message: "Enter the 6-digit code.",
      status: "error",
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: "email",
  });

  if (error) {
    console.error("verifyOtp:", error.message);

    return {
      email,
      message: isEmailRateLimitError(error)
        ? "Too many attempts. Wait a few minutes and try again."
        : isInvalidOtpError(error)
          ? "Code expired or invalid."
          : "Could not continue. Try again.",
      status: "error",
    };
  }

  redirect("/dashboard?welcome=1");
}
