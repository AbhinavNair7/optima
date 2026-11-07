"use client";

import { useActionState, useEffect, useRef, useState } from "react";

import { Loader2, Mail } from "lucide-react";

import {
  sendEmailOtp,
  verifyEmailOtp,
  type SendEmailOtpState,
  type VerifyEmailOtpState,
} from "@/lib/actions/email-otp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialSendState: SendEmailOtpState = {
  email: "",
  status: "idle",
};

const initialVerifyState: VerifyEmailOtpState = {
  email: "",
  status: "idle",
};

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_MS = 60_000;

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [resendAvailableAt, setResendAvailableAt] = useState(0);
  const [tokenDigits, setTokenDigits] = useState<string[]>(() =>
    Array.from({ length: OTP_LENGTH }, () => ""),
  );
  const tokenInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [sendState, sendFormAction, isSending] = useActionState(
    sendEmailOtp,
    initialSendState,
  );
  const [verifyState, verifyFormAction, isVerifying] = useActionState(
    verifyEmailOtp,
    initialVerifyState,
  );
  const sent = sendState.status === "sent" && !isEditingEmail;
  const activeEmail = sendState.email || email;
  const token = tokenDigits.join("");
  const resendSecondsRemaining = Math.max(
    Math.ceil((resendAvailableAt - now) / 1000),
    0,
  );
  const canResend = resendSecondsRemaining === 0;

  useEffect(() => {
    if (!sent || canResend) return;

    const timer = window.setInterval(() => setNow(Date.now()), 1000);

    return () => window.clearInterval(timer);
  }, [canResend, sent]);

  function updateTokenDigits(nextToken: string) {
    const digits = nextToken.replace(/\D/g, "").slice(0, OTP_LENGTH).split("");
    const nextDigits = Array.from(
      { length: OTP_LENGTH },
      (_, index) => digits[index] ?? "",
    );

    setTokenDigits(nextDigits);

    const focusIndex = Math.min(digits.length, OTP_LENGTH - 1);
    tokenInputRefs.current[focusIndex]?.focus();
  }

  function handleTokenChange(index: number, value: string) {
    const digits = value.replace(/\D/g, "");

    if (digits.length > 1) {
      updateTokenDigits(digits);
      return;
    }

    setTokenDigits((current) => {
      const nextDigits = [...current];
      nextDigits[index] = digits;
      return nextDigits;
    });

    if (digits && index < OTP_LENGTH - 1) {
      tokenInputRefs.current[index + 1]?.focus();
    }
  }

  function handleTokenKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key !== "Backspace" || tokenDigits[index]) return;

    tokenInputRefs.current[index - 1]?.focus();
  }

  function handleChangeEmail() {
    setIsEditingEmail(true);
    setTokenDigits(Array.from({ length: OTP_LENGTH }, () => ""));
  }

  function startResendCooldown() {
    setNow(Date.now());
    setResendAvailableAt(Date.now() + RESEND_COOLDOWN_MS);
  }

  if (sent) {
    return (
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-lg border bg-muted/40 p-4">
          <Mail aria-hidden="true" className="mt-0.5 size-4" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Check your email.</p>
            <p className="text-sm text-muted-foreground">
              Enter the 6-digit code to continue.
            </p>
          </div>
        </div>

        <form action={verifyFormAction} className="space-y-4">
          <input name="email" type="hidden" value={activeEmail} />
          <input name="token" type="hidden" value={token} />
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <Label htmlFor="token-0">Code</Label>
              <span
                className="text-xs tabular-nums text-muted-foreground"
                aria-live="polite"
              >
                {tokenDigits.filter(Boolean).length} of {OTP_LENGTH}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {tokenDigits.map((digit, index) => (
                <Input
                  key={index}
                  id={index === 0 ? "token-0" : undefined}
                  ref={(input) => {
                    tokenInputRefs.current[index] = input;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  className="h-12 px-0 text-center text-lg font-medium tabular-nums transition-shadow focus-visible:ring-2 focus-visible:ring-ring/40"
                  value={digit}
                  maxLength={1}
                  aria-label={`Code digit ${index + 1}`}
                  onChange={(event) =>
                    handleTokenChange(index, event.target.value)
                  }
                  onKeyDown={(event) => handleTokenKeyDown(index, event)}
                  onPaste={(event) => {
                    event.preventDefault();
                    updateTokenDigits(event.clipboardData.getData("text"));
                  }}
                />
              ))}
            </div>
          </div>
          {verifyState.message ? (
            <p className="text-sm text-destructive">{verifyState.message}</p>
          ) : null}
          <Button type="submit" className="w-full" disabled={isVerifying}>
            {isVerifying ? (
              <>
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                Continuing
              </>
            ) : (
              "Continue"
            )}
          </Button>
        </form>

        <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
          <div className="space-y-1">
            <p className="text-sm font-medium">Did not get it?</p>
            <p className="text-sm text-muted-foreground">
              Check the email address, then resend.
            </p>
          </div>
          {sendState.status === "error" && sendState.message ? (
            <p className="text-sm text-destructive">{sendState.message}</p>
          ) : null}
          <div className="grid grid-cols-2 gap-2">
            <form action={sendFormAction} onSubmit={startResendCooldown}>
              <input name="email" type="hidden" value={activeEmail} />
              <Button
                type="submit"
                variant="outline"
                className="w-full"
                disabled={isSending || !canResend}
              >
                {isSending ? (
                  <>
                    <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                    Sending
                  </>
                ) : canResend ? (
                  "Resend code"
                ) : (
                  `Resend in ${resendSecondsRemaining}s`
                )}
              </Button>
            </form>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={handleChangeEmail}
            >
              Change email
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      action={sendFormAction}
      className="space-y-4"
      onSubmit={() => {
        setIsEditingEmail(false);
        startResendCooldown();
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          required
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      {sendState.status === "error" && sendState.message ? (
        <p className="text-sm text-destructive">{sendState.message}</p>
      ) : null}
      <Button type="submit" className="w-full" disabled={isSending}>
        {isSending ? (
          <>
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Sending
          </>
        ) : (
          "Send code"
        )}
      </Button>
    </form>
  );
}
