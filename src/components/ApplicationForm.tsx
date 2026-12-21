"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/dictionaries";
import {
  APPLICATIONS_ENDPOINT,
  type ApplicationField,
  type ApplicationResult,
  type FieldError,
  type FieldErrors,
} from "@/lib/applications/contracts";
import { validateApplication } from "@/lib/applications/validation";
import { withAppLabels } from "./appLabels";

// Past this, the request may or may not have been stored, so the form says it couldn't confirm it.
const TIMEOUT_MS = 20_000;

// False in the server HTML and until hydration, true once React runs in the browser. Without JavaScript the form stays
// disabled: a native submit would post form fields the JSON endpoint refuses (415) and leave the page.
const noSubscription = () => () => {};
const useHydrated = () => useSyncExternalStore(noSubscription, () => true, () => false);

type FormDict = Dictionary["apply"]["form"];
type Status = "idle" | "submitting" | "failed" | "done";
type Messages = Partial<Record<ApplicationField, string>>;

interface ApplicationFormProps {
  dict: FormDict;
  locale: Locale;
  className?: string;
}

const FIELD_MESSAGE: Record<ApplicationField, Record<FieldError, keyof FormDict["errors"]>> = {
  name: { REQUIRED: "nameRequired", TOO_LONG: "nameTooLong", INVALID: "nameInvalid" },
  email: { REQUIRED: "emailRequired", TOO_LONG: "emailTooLong", INVALID: "emailInvalid" },
};
const FIELD_ERRORS: readonly unknown[] = ["REQUIRED", "TOO_LONG", "INVALID"] satisfies FieldError[];

/** Messages for the field errors we recognise; unknown fields or codes are dropped. */
function fieldMessages(errors: FieldErrors | undefined, dict: FormDict["errors"]): Messages {
  const messages: Messages = {};
  for (const field of ["name", "email"] as const) {
    const error = errors?.[field];
    if (FIELD_ERRORS.includes(error)) messages[field] = dict[FIELD_MESSAGE[field][error!]];
  }
  return messages;
}

/** 200 with { ok: true } is the only success; everything else, including unreadable bodies, is not. */
async function readResult(response: Response): Promise<ApplicationResult | null> {
  try {
    return (await response.json()) as ApplicationResult;
  } catch {
    return null;
  }
}

export default function ApplicationForm({ dict, locale, className = "" }: ApplicationFormProps) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Messages>({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  // A ref, not state, so a second press before the next render can't send a second request.
  const pending = useRef(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const hydrated = useHydrated();
  // Bumped each time field errors are shown, also when they are the same as before: focus moves and the message is
  // announced after the errors and their aria-describedby are in the DOM, even when focus is already on that field.
  const [errorRound, setErrorRound] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (status === "done") doneHeading.current?.focus();
  }, [status]);

  useEffect(() => {
    if (errorRound === 0) return;
    if (fieldErrors.name) nameInput.current?.focus();
    else if (fieldErrors.email) emailInput.current?.focus();
    // Only a new round moves focus: typing that clears an error must not pull focus back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errorRound]);

  const showFieldErrors = (messages: Messages) => {
    setStatus("idle");
    setFieldErrors(messages);
    setAnnouncement(messages.name ?? messages.email ?? "");
    setErrorRound((round) => round + 1);
  };

  const fail = (message: string) => {
    setStatus("failed");
    setFormError(message);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    setFormError("");
    const checked = validateApplication({ name, email });
    if (!checked.ok) {
      showFieldErrors(fieldMessages(checked.fieldErrors, dict.errors));
      return;
    }

    pending.current = true;
    setFieldErrors({});
    setAnnouncement("");
    setStatus("submitting");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(APPLICATIONS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.value),
        signal: controller.signal,
      });
      const result = await readResult(response);

      const serverFields =
        result?.ok === false && result.code === "VALIDATION_ERROR"
          ? fieldMessages(result.fieldErrors, dict.errors)
          : {};

      if (response.status === 200 && result?.ok === true) {
        setStatus("done");
      } else if (serverFields.name || serverFields.email) {
        showFieldErrors(serverFields);
      } else if (result?.ok === false && result.code === "RATE_LIMITED") {
        fail(dict.errors.rateLimited);
      } else if (result?.ok === false && result.code === "PAYLOAD_TOO_LARGE") {
        fail(dict.errors.tooLarge);
      } else if (
        result?.ok === false &&
        ["INVALID_REQUEST", "FORBIDDEN", "UNSUPPORTED_MEDIA_TYPE"].includes(result.code)
      ) {
        fail(dict.errors.rejected);
      } else {
        // UNAVAILABLE, INTERNAL_ERROR, a VALIDATION_ERROR without a field error we recognise,
        // or a response we can't read.
        fail(dict.errors.unconfirmed);
      }
    } catch {
      // Network failure or timeout: the request may still have been stored.
      fail(dict.errors.unconfirmed);
    } finally {
      clearTimeout(timer);
      pending.current = false;
    }
  }

  const submitting = status === "submitting";

  return (
    <div className={className}>
      <p role="status" className="sr-only">
        {submitting ? dict.submitting : ""}
      </p>
      {/* One region that stays in the DOM; each round changes its text (a no-break space on every other round), so the
          same message is announced again when focus is already on the field that is still wrong. Emptied once the
          errors are fixed or a valid request goes out, so no old error is left before the confirmation. */}
      <p aria-live="assertive" className="sr-only">
        {announcement ? announcement + (errorRound % 2 === 0 ? "\u00a0" : "") : ""}
      </p>

      {status === "done" ? (
        <div className="rounded-nk-window border border-nk-line bg-nk-paper p-6 text-center shadow-nk md:p-8">
          <h3
            ref={doneHeading}
            tabIndex={-1}
            className="text-xl font-semibold text-nk-ink focus:outline-none"
          >
            {dict.doneHeading}
          </h3>
          <p className="mt-2 text-pretty leading-relaxed text-nk-secondary">{dict.doneBody}</p>
          <p className="mt-2 text-pretty leading-relaxed text-nk-secondary">
            {withAppLabels(dict.doneExisting, locale)}
          </p>
          {/* The same text for a new or a repeated request, and a link that carries nothing from the form. */}
          <a
            href={`/${locale}/updates`}
            className="mt-4 inline-flex min-h-11 items-center font-semibold text-nk-accent underline underline-offset-4"
          >
            {dict.doneLink}
          </a>
        </div>
      ) : (
        <form
          method="post"
          action={APPLICATIONS_ENDPOINT}
          noValidate
          onSubmit={handleSubmit}
          aria-busy={submitting}
          className="rounded-nk-window border border-nk-line bg-nk-paper p-5 text-left shadow-nk md:p-6"
        >
          <fieldset disabled={!hydrated} className="m-0 min-w-0 space-y-5 border-0 p-0">
            <div>
              <label htmlFor={`${id}-name`} className="font-semibold text-nk-ink">
                {dict.nameLabel}
              </label>
              <input
                ref={nameInput}
                id={`${id}-name`}
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) {
                    setFieldErrors((prev) => ({ ...prev, name: undefined }));
                    setAnnouncement(fieldErrors.email ?? "");
                  }
                }}
                aria-invalid={fieldErrors.name ? true : undefined}
                aria-describedby={fieldErrors.name ? `${id}-name-error` : undefined}
                className="mt-2 h-12 w-full rounded-nk-control border border-nk-edge bg-nk-paper px-4 text-base text-nk-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-nk-error disabled:opacity-60"
              />
              {fieldErrors.name && (
                <p id={`${id}-name-error`} className="mt-2 text-sm font-medium text-nk-error">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${id}-email`} className="font-semibold text-nk-ink">
                {dict.emailLabel}
              </label>
              <input
                ref={emailInput}
                id={`${id}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    setAnnouncement(fieldErrors.name ?? "");
                  }
                }}
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={fieldErrors.email ? `${id}-email-error` : undefined}
                className="mt-2 h-12 w-full rounded-nk-control border border-nk-edge bg-nk-paper px-4 text-base text-nk-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-nk-error disabled:opacity-60"
              />
              {fieldErrors.email && (
                <p id={`${id}-email-error`} className="mt-2 text-sm font-medium text-nk-error">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <p className="text-sm leading-relaxed text-nk-muted">{dict.purpose}</p>

            {formError && (
              <p role="alert" className="rounded-nk-control bg-nk-error-surface px-3 py-2 text-sm font-medium text-nk-error">
                {formError}
              </p>
            )}

            <button
              type="submit"
              aria-disabled={submitting}
              className="inline-flex h-12 w-full items-center justify-center rounded-nk-control bg-nk-action px-7 text-base font-semibold text-nk-on-action transition-colors duration-150 hover:bg-nk-action-hover aria-disabled:cursor-wait aria-disabled:opacity-70 disabled:opacity-60"
            >
              {submitting ? dict.submitting : dict.submit}
            </button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
