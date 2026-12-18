import { Logger } from "../lib/logger.js";

/*
 * This file is not generated. `.speakeasy/patches/src/lib/sdks.ts.patch`
 * wraps the caller's `debugLogger` with `redactDebugLogger` so the request and
 * response logging in `src/lib/sdks.ts` never prints credentials.
 */

const REDACTED = "[REDACTED]";

const SENSITIVE_HEADERS = new Set([
  "authorization",
  "cookie",
  "proxy-authorization",
  "set-cookie",
  "x-api-key",
]);

const SENSITIVE_KEY_SUFFIXES = [
  "apikey",
  "password",
  "privatekey",
  "secret",
  "token",
];

// Query parameters that carry credentials without a secret-like suffix. Any
// query parameter whose name ends in `key` (`license_key`, `access_key`) is
// also treated as a credential.
const SENSITIVE_QUERY_PARAMS = new Set([
  "auth",
  "authorization",
  "code",
  "sig",
  "signature",
]);

// Header and multipart field lines are logged as a single "name: value" string.
const NAME_VALUE_LINE = /^([A-Za-z0-9_.-]+):\s/;

// Passwords and query values can contain quotes and angle brackets, so a URL
// runs until whitespace or the start of the next URL. Splitting at every
// scheme keeps URLs packed into one string (minified JSON, `?next=` values)
// from hiding behind an earlier URL.
const URL_PATTERN = /https?:\/\/(?:(?!https?:\/\/)\S)+/gi;
// The query parameter whose value a URL match starts inside, if any.
const QUERY_PARAM_BEFORE = /[?&]([^?&=\s]+)=[^&\s]*$/;

function isSensitiveKey(key: string): boolean {
  const normalized = key.toLowerCase().replace(/[-_]/g, "");
  return SENSITIVE_KEY_SUFFIXES.some((suffix) => normalized.endsWith(suffix));
}

function isSensitiveQueryParam(name: string): boolean {
  const normalized = name.toLowerCase().replace(/[-_]/g, "");
  return SENSITIVE_QUERY_PARAMS.has(normalized)
    || normalized.endsWith("key")
    || isSensitiveKey(name);
}

// Strips user info and credential-bearing query values from every URL in the
// string, so endpoints such as `https://user:pass@host/?api_key=...` stay
// readable without leaking the credentials. A URL the parser rejects, for
// example a password with an unencoded `#`, `/`, or `?`, has no reliable
// credential boundaries, so everything after the scheme is redacted.
function redactUrls(text: string): string {
  return text.replace(URL_PATTERN, (match, offset: number) => {
    // A URL inside the value of a sensitive query parameter
    // (`?token=https://...`) is part of a credential, not a link.
    const before = text.slice(Math.max(0, offset - 256), offset);
    const param = QUERY_PARAM_BEFORE.exec(before)?.[1];
    if (param && isSensitiveQueryParam(param)) {
      return REDACTED;
    }
    let url: URL;
    try {
      url = new URL(match);
    } catch {
      return `${match.slice(0, match.indexOf("//") + 2)}${REDACTED}`;
    }
    let changed = false;
    if (url.username || url.password) {
      url.username = "";
      url.password = "";
      changed = true;
    }
    for (const name of new Set(url.searchParams.keys())) {
      if (isSensitiveQueryParam(name)) {
        url.searchParams.set(name, REDACTED);
        changed = true;
      }
    }
    return changed ? url.toString() : match;
  });
}

function redactLine(line: string): string {
  const match = NAME_VALUE_LINE.exec(line);
  const name = match?.[1];
  if (
    name && (SENSITIVE_HEADERS.has(name.toLowerCase()) || isSensitiveKey(name))
  ) {
    return `${name}: ${REDACTED}`;
  }
  return redactUrls(line);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

// Header maps in JSON bodies (for example a drain's `delivery.headers`) hold
// arbitrary authentication headers whose names a deny list can never cover,
// so every value is redacted and only the header names stay visible.
function redactHeaderMap(headers: Record<string, unknown>): unknown {
  const redacted: Record<string, unknown> = {};
  for (const [name, entry] of Object.entries(headers)) {
    redacted[name] = entry == null ? entry : REDACTED;
  }
  return redacted;
}

function redactValue(value: unknown): unknown {
  if (typeof value === "string") {
    return redactUrls(value);
  }
  if (Array.isArray(value)) {
    return value.map(redactValue);
  }
  if (!isPlainObject(value)) {
    return value;
  }
  const redacted: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (entry != null && isSensitiveKey(key)) {
      redacted[key] = REDACTED;
    } else if (key.toLowerCase() === "headers" && isPlainObject(entry)) {
      redacted[key] = redactHeaderMap(entry);
    } else {
      redacted[key] = redactValue(entry);
    }
  }
  return redacted;
}

function redactArg(arg: unknown): unknown {
  return typeof arg === "string" ? redactLine(arg) : redactValue(arg);
}

export function redactDebugLogger(
  logger: Logger | undefined,
): Logger | undefined {
  if (!logger) {
    return undefined;
  }
  return {
    group: (label?: string) =>
      logger.group(label === undefined ? label : redactLine(label)),
    groupEnd: () => logger.groupEnd(),
    log: (message: any, ...args: any[]) =>
      logger.log(redactArg(message), ...args.map(redactArg)),
  };
}
