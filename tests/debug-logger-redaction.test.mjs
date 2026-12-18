import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { inspect } from "node:util";
import test from "node:test";
import { Vercel } from "../esm/index.js";
import { HTTPClient } from "../esm/lib/http.js";

const API_TOKEN = "vercel_api_token_1234567890";
const WEBHOOK_SECRET = "webhook_signing_secret_1234567890";

function captureLogger() {
  const lines = [];
  const record = (...args) => {
    lines.push(args.map((arg) => inspect(arg, { depth: null })).join(" "));
  };
  return {
    lines,
    logger: { group: record, groupEnd: () => {}, log: record },
  };
}

function webhookClient() {
  return new HTTPClient({
    fetcher: async () =>
      new Response(
        JSON.stringify({
          id: "account_hook_1234567890",
          url: "https://example.com/webhook",
          events: ["deployment.created"],
          ownerId: "team_1234567890",
          createdAt: 1234567890123,
          updatedAt: 1234567890123,
          secret: WEBHOOK_SECRET,
        }),
        {
          status: 200,
          headers: {
            "content-type": "application/json",
            "set-cookie": `session=${API_TOKEN}`,
          },
        },
      ),
  });
}

test("redacts the API token and webhook secret from debug logs", async () => {
  const { lines, logger } = captureLogger();
  const vercel = new Vercel({
    bearerToken: API_TOKEN,
    httpClient: webhookClient(),
    debugLogger: logger,
  });

  const result = await vercel.webhooks.createWebhook({
    teamId: "team_1234567890",
    requestBody: {
      url: "https://example.com/webhook",
      events: ["deployment.created"],
    },
  });

  assert.equal(result.secret, WEBHOOK_SECRET);

  const output = lines.join("\n");
  assert.match(output, /authorization: \[REDACTED\]/i);
  assert.match(output, /set-cookie: \[REDACTED\]/i);
  assert.match(output, /secret: '\[REDACTED\]'/);
  assert.match(output, /https:\/\/example\.com\/webhook/);
  assert.doesNotMatch(output, new RegExp(API_TOKEN));
  assert.doesNotMatch(output, new RegExp(WEBHOOK_SECRET));
});

test("redacts non-string values under secret-like keys", async () => {
  const { lines, logger } = captureLogger();
  const vercel = new Vercel({
    bearerToken: API_TOKEN,
    httpClient: new HTTPClient({
      fetcher: async () =>
        new Response(
          JSON.stringify({
            secret: 9876543210,
            token: ["token_value_1", "token_value_2"],
            clientSecret: { value: "nested_secret_value_1" },
            url: "https://example.com/webhook",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
    }),
    debugLogger: logger,
  });

  await vercel.webhooks
    .createWebhook({
      teamId: "team_1234567890",
      requestBody: {
        url: "https://example.com/webhook",
        events: ["deployment.created"],
      },
    })
    .catch(() => {});

  const output = lines.join("\n");
  assert.match(output, /https:\/\/example\.com\/webhook/);
  assert.doesNotMatch(output, /9876543210/);
  assert.doesNotMatch(output, /token_value_/);
  assert.doesNotMatch(output, /nested_secret_value_1/);
});

const COLLECTOR_TOKEN = "collector_bearer_token_1234567890";
const VENDOR_KEY = "vendor_team_key_1234567890";
const ENDPOINT_PASSWORD = "endpoint_pass'word_1234567890";
const ENDPOINT_QUERY_KEY = "endpoint_query_key_1234567890";
const ENDPOINT_LICENSE_KEY = "endpoint_license_key_1234567890";
const DRAIN_ENDPOINT =
  `https://drain_user:${ENDPOINT_PASSWORD}@collector.example.com/ingest?region=us&api_key=${ENDPOINT_QUERY_KEY}&License-Key=${ENDPOINT_LICENSE_KEY}`;

function drainDelivery() {
  return {
    type: "http",
    endpoint: DRAIN_ENDPOINT,
    encoding: "json",
    headers: {
      Authorization: `Bearer ${COLLECTOR_TOKEN}`,
      "X-Honeycomb-Team": VENDOR_KEY,
    },
  };
}

function drainClient(logger) {
  return new Vercel({
    bearerToken: API_TOKEN,
    httpClient: new HTTPClient({
      fetcher: async () =>
        new Response(
          JSON.stringify({
            id: "drain_1234567890",
            name: "example_drain",
            delivery: drainDelivery(),
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
    }),
    debugLogger: logger,
  });
}

function assertDrainCredentialsRedacted(output) {
  assert.match(output, /Authorization: '\[REDACTED\]'/);
  assert.match(output, /'X-Honeycomb-Team': '\[REDACTED\]'/);
  assert.match(output, /collector\.example\.com\/ingest\?region=us/);
  assert.doesNotMatch(output, new RegExp(COLLECTOR_TOKEN));
  assert.doesNotMatch(output, new RegExp(VENDOR_KEY));
  assert.doesNotMatch(output, new RegExp(ENDPOINT_PASSWORD));
  assert.doesNotMatch(output, new RegExp(ENDPOINT_QUERY_KEY));
  assert.doesNotMatch(output, new RegExp(ENDPOINT_LICENSE_KEY));
  assert.doesNotMatch(output, /drain_user/);
}

test("redacts drain headers and endpoint credentials from request bodies", async () => {
  const { lines, logger } = captureLogger();

  await drainClient(logger)
    .drains.createDrain({
      teamId: "team_1234567890",
      requestBody: {
        name: "example_drain",
        projects: "all",
        schemas: { log: { version: "v1" } },
        delivery: drainDelivery(),
      },
    })
    .catch(() => {});

  const requestBody = lines.slice(
    lines.findIndex((line) => line.includes("> Request")),
    lines.findIndex((line) => line.includes("< Response")),
  ).join("\n");
  assertDrainCredentialsRedacted(requestBody);
});

test("redacts drain headers and endpoint credentials from response bodies", async () => {
  const { lines, logger } = captureLogger();

  await drainClient(logger)
    .drains.getDrain({ id: "drain_1234567890", teamId: "team_1234567890" })
    .catch(() => {});

  const responseBody = lines.slice(
    lines.findIndex((line) => line.includes("< Response")),
  ).join("\n");
  assertDrainCredentialsRedacted(responseBody);
});

test("redacts endpoints the URL parser rejects", async () => {
  const secret = "malformed_secret_1234567890";
  const endpoints = [
    `https://drain_user:${secret}#x@collector.example.com/ingest`,
    `https://drain_user:${secret}/x@collector.example.com/ingest`,
    `https://drain_user:${secret}?x@collector.example.com/ingest`,
    `https://drain_user:1234567890/${secret}@collector.example.com/ingest`,
    `https://drain_user:${secret}@collector.example.com:99999/ingest`,
    `https://collector.example.com:99999/ingest?api_key=${secret}`,
    `https://drain_user:pw@collector.example.com:99999/ingest?api_key=x@${secret}`,
  ];

  for (const endpoint of endpoints) {
    const { lines, logger } = captureLogger();

    await drainClient(logger)
      .drains.createDrain({
        teamId: "team_1234567890",
        requestBody: {
          name: "example_drain",
          projects: "all",
          schemas: { log: { version: "v1" } },
          delivery: { ...drainDelivery(), endpoint },
        },
      })
      .catch(() => {});

    const output = lines.join("\n");
    assert.match(output, /endpoint: 'https:\/\/\[REDACTED\]'/, endpoint);
    assert.doesNotMatch(output, new RegExp(secret), endpoint);
    assert.doesNotMatch(output, /drain_user/, endpoint);
  }
});

test("redacts credentials containing quotes or angle brackets", async () => {
  const secret = "punctuated_secret_1234567890";
  const endpoints = [
    `https://drain_user:pa"${secret}@collector.example.com/ingest`,
    `https://drain_user:pa<${secret}>@collector.example.com/ingest`,
    `https://collector.example.com/ingest?api_key=ab"${secret}`,
  ];

  for (const endpoint of endpoints) {
    const { lines, logger } = captureLogger();

    await drainClient(logger)
      .drains.createDrain({
        teamId: "team_1234567890",
        requestBody: {
          name: "example_drain",
          projects: "all",
          schemas: { log: { version: "v1" } },
          delivery: { ...drainDelivery(), endpoint },
        },
      })
      .catch(() => {});

    const output = lines.join("\n");
    assert.doesNotMatch(output, new RegExp(secret), endpoint);
    assert.doesNotMatch(output, /drain_user/, endpoint);
  }
});

test("redacts each URL packed into one string", async () => {
  const secret = "packed_secret_1234567890";
  const packed = [
    `{"docs":"https://example.com/docs","drain":"https://drain_user:${secret}@collector.example.com/ingest"}`,
    `https://example.com/login?next=https://drain_user:${secret}@collector.example.com/ingest`,
    `https://collector.example.com/ingest?password=https://example.com/${secret}`,
    `https://collector.example.com/ingest?region=us&License-Key=https://example.com/${secret}`,
    `https://collector.example.com/ingest?password=prefix-https://example.com/${secret}`,
  ];
  const { lines, logger } = captureLogger();
  const vercel = new Vercel({
    bearerToken: API_TOKEN,
    httpClient: new HTTPClient({
      fetcher: async () =>
        new Response(JSON.stringify({ text: packed }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    }),
    debugLogger: logger,
  });

  await vercel.drains
    .getDrain({ id: "drain_1234567890", teamId: "team_1234567890" })
    .catch(() => {});

  const output = lines.join("\n");
  assert.match(output, /https:\/\/example\.com\/docs/);
  assert.doesNotMatch(output, new RegExp(secret));
  assert.doesNotMatch(output, /drain_user/);
});

test("leaves URLs without credentials unchanged", async () => {
  const urls = [
    "https://registry.example.com/@scope/pkg",
    "https://example.com/users/@me#@section",
    "https://example.com/invite?email=someone@example.com",
  ];
  const { lines, logger } = captureLogger();
  const vercel = new Vercel({
    bearerToken: API_TOKEN,
    httpClient: new HTTPClient({
      fetcher: async () =>
        new Response(JSON.stringify({ urls }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    }),
    debugLogger: logger,
  });

  await vercel.drains
    .getDrain({ id: "drain_1234567890", teamId: "team_1234567890" })
    .catch(() => {});

  const output = lines.join("\n");
  for (const url of urls) {
    assert.ok(output.includes(url), url);
  }
});

test("preserves the debug logger redaction across generations", async () => {
  const patch = await readFile(
    ".speakeasy/patches/src/lib/sdks.ts.patch",
    "utf8",
  );
  assert.match(patch, /redactDebugLogger\(this\._options\.debugLogger\)/);

  const generatorConfig = await readFile(".speakeasy/gen.yaml", "utf8");
  assert.match(generatorConfig, /tests\/debug-logger-redaction\.test\.mjs/);
});
