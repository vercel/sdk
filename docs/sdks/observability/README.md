# Observability

## Overview

### Available Operations

* [listObservabilityMetrics](#listobservabilitymetrics) - List metrics
* [queryObservabilityMetrics](#queryobservabilitymetrics) - Query metrics
* [listObservabilityMetricAttributes](#listobservabilitymetricattributes) - List custom metric attributes
* [getObservabilityMetricMetadata](#getobservabilitymetricmetadata) - Get custom metric metadata
* [updateObservabilityMetricMetadata](#updateobservabilitymetricmetadata) - Set custom metric metadata
* [deleteObservabilityMetricMetadata](#deleteobservabilitymetricmetadata) - Delete custom metric metadata
* [getObservabilityConfigurationProjects](#getobservabilityconfigurationprojects) - Lists disabled Observability Plus projects
* [updateObservabilityConfigurationProject](#updateobservabilityconfigurationproject) - Updates a disabled Observability Plus project setting
* [~~createObservabilityQuery~~](#createobservabilityquery) - Deprecated: Use POST /v1/observability/metrics instead. Query observability metrics :warning: **Deprecated**
* [~~getObservabilitySchema~~](#getobservabilityschema) - Deprecated: Use GET /v1/observability/metrics/schema instead. List observability metrics schema :warning: **Deprecated**
* [~~getObservabilitySchemaByMetricId~~](#getobservabilityschemabymetricid) - Deprecated: Use GET /v1/observability/metrics/schema instead. Get observability metric schema detail :warning: **Deprecated**

## listObservabilityMetrics

Returns the system metrics available to a team and the custom metrics recently observed for its projects.

Each metric includes its identifier, description, unit, supported aggregations and dimensions for use with `POST /v1/observability/metrics`. Query access is checked separately.

Results are paginated and searchable by metric ID or system metric description. Project and activity filters apply only to custom metrics. A custom metric can have historical data but no activity in the default 24-hour window. An earlier `activeSince` includes older activity.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listObservabilityMetrics" method="get" path="/v1/observability/metrics/schema" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.listObservabilityMetrics({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    search: "vercel.cdn_request.count",
    limit: 5,
    kind: "system",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityListObservabilityMetrics } from "@vercel/sdk/funcs/observabilityListObservabilityMetrics.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityListObservabilityMetrics(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    search: "vercel.cdn_request.count",
    limit: 5,
    kind: "system",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityListObservabilityMetrics failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListObservabilityMetricsRequest](../../models/listobservabilitymetricsrequest.md)                                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListObservabilityMetricsResponse](../../models/listobservabilitymetricsresponse.md)\>**

### Errors

| Error Type                           | Status Code                          | Content Type                         |
| ------------------------------------ | ------------------------------------ | ------------------------------------ |
| models.ObservabilityApiErrorResponse | 400, 401, 402, 403, 413              | application/json                     |
| models.ObservabilityApiErrorResponse | 429                                  | application/json                     |
| models.ObservabilityApiErrorResponse | 500, 502, 503, 504                   | application/json                     |
| models.SDKError                      | 4XX, 5XX                             | \*/\*                                |

## queryObservabilityMetrics

Calculates one or more system or custom metrics over a time range for a team or selected projects.

Queries can filter events using KQL, group results by dimensions and combine metrics using arithmetic formulas. For example, a query can calculate the percentage of function invocations that returned a server error, grouped by route.

The response includes a summary for the full time range. Setting `bucketSeconds` or `calendarBucket` also returns a time series. Groups can be ranked by their values over the full range.

When all metrics are custom, `groupBy` and KQL filters accept `plan`, `attributes.plan` and `attributes/'plan'` for the same key. Built-in and reserved names take precedence: `deploymentId` is a built-in dimension, while `attributes/'deploymentId'` is a custom attribute.

See `GET /v1/observability/metrics/schema` for available metrics, aggregations and dimensions. Built-in dimension names are camelCase, such as `requestPath` and `httpStatus`.

### Example Usage: customLatency

<!-- UsageSnippet language="typescript" operationID="queryObservabilityMetrics" method="post" path="/v1/observability/metrics" example="customLatency" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.queryObservabilityMetrics({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      groupBy: [
        "plan",
      ],
      filter: "region:\"us-east\"",
      metrics: {
        "p95": {
          metric: "checkout.latency",
          aggregation: "p95",
        },
      },
      rowLimit: 5,
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityQueryObservabilityMetrics } from "@vercel/sdk/funcs/observabilityQueryObservabilityMetrics.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityQueryObservabilityMetrics(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      groupBy: [
        "plan",
      ],
      filter: "region:\"us-east\"",
      metrics: {
        "p95": {
          metric: "checkout.latency",
          aggregation: "p95",
        },
      },
      rowLimit: 5,
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityQueryObservabilityMetrics failed:", res.error);
  }
}

run();
```
### Example Usage: pageByRoute

<!-- UsageSnippet language="typescript" operationID="queryObservabilityMetrics" method="post" path="/v1/observability/metrics" example="pageByRoute" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.queryObservabilityMetrics({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      groupBy: [
        "route",
      ],
      metrics: {
        "requests": {
          metric: "vercel.cdn_request.count",
          aggregation: "count",
        },
      },
      rowLimit: 10,
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityQueryObservabilityMetrics } from "@vercel/sdk/funcs/observabilityQueryObservabilityMetrics.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityQueryObservabilityMetrics(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      groupBy: [
        "route",
      ],
      metrics: {
        "requests": {
          metric: "vercel.cdn_request.count",
          aggregation: "count",
        },
      },
      rowLimit: 10,
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityQueryObservabilityMetrics failed:", res.error);
  }
}

run();
```
### Example Usage: topFiveSeriesAndOther

<!-- UsageSnippet language="typescript" operationID="queryObservabilityMetrics" method="post" path="/v1/observability/metrics" example="topFiveSeriesAndOther" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.queryObservabilityMetrics({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      bucketSeconds: 300,
      groupBy: [
        "route",
      ],
      metrics: {
        "calls": {
          metric: "vercel.function_invocation.count",
          aggregation: "count",
        },
      },
      seriesSelection: {
        limit: 5,
        remainder: "aggregate",
        rankBy: [
          {
            metric: "calls",
            direction: "desc",
          },
        ],
      },
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityQueryObservabilityMetrics } from "@vercel/sdk/funcs/observabilityQueryObservabilityMetrics.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityQueryObservabilityMetrics(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      bucketSeconds: 300,
      groupBy: [
        "route",
      ],
      metrics: {
        "calls": {
          metric: "vercel.function_invocation.count",
          aggregation: "count",
        },
      },
      seriesSelection: {
        limit: 5,
        remainder: "aggregate",
        rankBy: [
          {
            metric: "calls",
            direction: "desc",
          },
        ],
      },
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityQueryObservabilityMetrics failed:", res.error);
  }
}

run();
```
### Example Usage: topRoutesBy5xxShare

<!-- UsageSnippet language="typescript" operationID="queryObservabilityMetrics" method="post" path="/v1/observability/metrics" example="topRoutesBy5xxShare" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.queryObservabilityMetrics({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      groupBy: [
        "route",
      ],
      filter: "environment:\"production\"",
      metrics: {
        "calls": {
          metric: "vercel.function_invocation.count",
          aggregation: "count",
        },
        "failed": {
          metric: "vercel.function_invocation.count",
          aggregation: "count",
          filter: "httpStatus >= 500 and httpStatus < 600",
        },
      },
      formulas: {
        "errorPct": "100 * failed / calls",
      },
      outputs: [
        "calls",
        "errorPct",
      ],
      rowLimit: 5,
      orderBy: [
        {
          metric: "errorPct",
          direction: "desc",
        },
      ],
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityQueryObservabilityMetrics } from "@vercel/sdk/funcs/observabilityQueryObservabilityMetrics.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityQueryObservabilityMetrics(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    requestBody: {
      groupBy: [
        "route",
      ],
      filter: "environment:\"production\"",
      metrics: {
        "calls": {
          metric: "vercel.function_invocation.count",
          aggregation: "count",
        },
        "failed": {
          metric: "vercel.function_invocation.count",
          aggregation: "count",
          filter: "httpStatus >= 500 and httpStatus < 600",
        },
      },
      formulas: {
        "errorPct": "100 * failed / calls",
      },
      outputs: [
        "calls",
        "errorPct",
      ],
      rowLimit: 5,
      orderBy: [
        {
          metric: "errorPct",
          direction: "desc",
        },
      ],
      scope: {
        ownerId: "team_demo",
        projectIds: [
          "prj_demo",
        ],
      },
      timeRange: {
        start: new Date("2026-12-16T09:00:00Z"),
        end: new Date("2026-12-16T09:15:00Z"),
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityQueryObservabilityMetrics failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.QueryObservabilityMetricsRequest](../../models/queryobservabilitymetricsrequest.md)                                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.QueryObservabilityMetricsResponse](../../models/queryobservabilitymetricsresponse.md)\>**

### Errors

| Error Type                           | Status Code                          | Content Type                         |
| ------------------------------------ | ------------------------------------ | ------------------------------------ |
| models.ObservabilityApiErrorResponse | 400, 401, 402, 403, 413, 415, 422    | application/json                     |
| models.ObservabilityApiErrorResponse | 429                                  | application/json                     |
| models.ObservabilityApiErrorResponse | 500, 502, 503, 504                   | application/json                     |
| models.SDKError                      | 4XX, 5XX                             | \*/\*                                |

## listObservabilityMetricAttributes

Returns the attribute keys recently observed for a custom metric. `GET /v1/observability/metrics/schema` already includes these keys in `dimensions` for grouping and filtering. This endpoint searches just the attribute keys.

For example, a `checkout.latency` metric might have `region`, `plan` and `paymentMethod` attributes. Results are paginated and include keys, not values.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listObservabilityMetricAttributes" method="get" path="/v1/observability/metrics/attributes" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.listObservabilityMetricAttributes({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    search: "plan",
    limit: 5,
    metric: "checkout.latency",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityListObservabilityMetricAttributes } from "@vercel/sdk/funcs/observabilityListObservabilityMetricAttributes.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityListObservabilityMetricAttributes(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    search: "plan",
    limit: 5,
    metric: "checkout.latency",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityListObservabilityMetricAttributes failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListObservabilityMetricAttributesRequest](../../models/listobservabilitymetricattributesrequest.md)                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListObservabilityMetricAttributesResponse](../../models/listobservabilitymetricattributesresponse.md)\>**

### Errors

| Error Type                           | Status Code                          | Content Type                         |
| ------------------------------------ | ------------------------------------ | ------------------------------------ |
| models.ObservabilityApiErrorResponse | 400, 401, 402, 403, 413              | application/json                     |
| models.ObservabilityApiErrorResponse | 429                                  | application/json                     |
| models.ObservabilityApiErrorResponse | 500, 502, 503, 504                   | application/json                     |
| models.SDKError                      | 4XX, 5XX                             | \*/\*                                |

## getObservabilityMetricMetadata

Returns the description and unit configured for a custom metric across the team. A null `metadata` field means no metadata is configured, not that the metric is unknown. Requires permission to read Observability data.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getObservabilityMetricMetadata" method="get" path="/v1/observability/metrics/metadata" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.getObservabilityMetricMetadata({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    metric: "abc",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityGetObservabilityMetricMetadata } from "@vercel/sdk/funcs/observabilityGetObservabilityMetricMetadata.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityGetObservabilityMetricMetadata(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    metric: "abc",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityGetObservabilityMetricMetadata failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetObservabilityMetricMetadataRequest](../../models/getobservabilitymetricmetadatarequest.md)                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetObservabilityMetricMetadataResponse](../../models/getobservabilitymetricmetadataresponse.md)\>**

### Errors

| Error Type                           | Status Code                          | Content Type                         |
| ------------------------------------ | ------------------------------------ | ------------------------------------ |
| models.ObservabilityApiErrorResponse | 400, 401, 403                        | application/json                     |
| models.ObservabilityApiErrorResponse | 429                                  | application/json                     |
| models.ObservabilityApiErrorResponse | 500, 503                             | application/json                     |
| models.SDKError                      | 4XX, 5XX                             | \*/\*                                |

## updateObservabilityMetricMetadata

Creates or replaces the description and unit of a custom metric for the team without changing recorded observations. Omitting `description` removes the previous description. Requires permission to update Observability notebooks.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateObservabilityMetricMetadata" method="put" path="/v1/observability/metrics/metadata" example="checkoutLatency" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.updateObservabilityMetricMetadata({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    metric: "abc",
    requestBody: {
      description: "Checkout duration",
      unit: "milliseconds",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityUpdateObservabilityMetricMetadata } from "@vercel/sdk/funcs/observabilityUpdateObservabilityMetricMetadata.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityUpdateObservabilityMetricMetadata(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    metric: "abc",
    requestBody: {
      description: "Checkout duration",
      unit: "milliseconds",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityUpdateObservabilityMetricMetadata failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.UpdateObservabilityMetricMetadataRequest](../../models/updateobservabilitymetricmetadatarequest.md)                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.UpdateObservabilityMetricMetadataResponse](../../models/updateobservabilitymetricmetadataresponse.md)\>**

### Errors

| Error Type                           | Status Code                          | Content Type                         |
| ------------------------------------ | ------------------------------------ | ------------------------------------ |
| models.ObservabilityApiErrorResponse | 400, 401, 403, 413, 415              | application/json                     |
| models.ObservabilityApiErrorResponse | 429                                  | application/json                     |
| models.ObservabilityApiErrorResponse | 500, 503                             | application/json                     |
| models.SDKError                      | 4XX, 5XX                             | \*/\*                                |

## deleteObservabilityMetricMetadata

Removes the description and unit configured for a custom metric across all projects in the team. The metric and its recorded observations are not deleted. Requires permission to update Observability notebooks.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="deleteObservabilityMetricMetadata" method="delete" path="/v1/observability/metrics/metadata" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.deleteObservabilityMetricMetadata({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    metric: "abc",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityDeleteObservabilityMetricMetadata } from "@vercel/sdk/funcs/observabilityDeleteObservabilityMetricMetadata.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityDeleteObservabilityMetricMetadata(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    metric: "abc",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityDeleteObservabilityMetricMetadata failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.DeleteObservabilityMetricMetadataRequest](../../models/deleteobservabilitymetricmetadatarequest.md)                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.DeleteObservabilityMetricMetadataResponse](../../models/deleteobservabilitymetricmetadataresponse.md)\>**

### Errors

| Error Type                           | Status Code                          | Content Type                         |
| ------------------------------------ | ------------------------------------ | ------------------------------------ |
| models.ObservabilityApiErrorResponse | 400, 401, 403                        | application/json                     |
| models.ObservabilityApiErrorResponse | 429                                  | application/json                     |
| models.ObservabilityApiErrorResponse | 500, 503                             | application/json                     |
| models.SDKError                      | 4XX, 5XX                             | \*/\*                                |

## getObservabilityConfigurationProjects

Lists the projects that are currently configured as disabled for Observability Plus on a team.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getObservabilityConfigurationProjects" method="get" path="/v1/observability/manage/configuration/projects" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.getObservabilityConfigurationProjects({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityGetObservabilityConfigurationProjects } from "@vercel/sdk/funcs/observabilityGetObservabilityConfigurationProjects.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityGetObservabilityConfigurationProjects(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityGetObservabilityConfigurationProjects failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetObservabilityConfigurationProjectsRequest](../../models/getobservabilityconfigurationprojectsrequest.md)                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetObservabilityConfigurationProjectsResponseBody](../../models/getobservabilityconfigurationprojectsresponsebody.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| models.SDKError | 4XX, 5XX        | \*/\*           |

## updateObservabilityConfigurationProject

Updates whether Observability Plus is disabled for a single project.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateObservabilityConfigurationProject" method="put" path="/v1/observability/manage/configuration/projects/{projectIdOrName}" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.updateObservabilityConfigurationProject({
    projectIdOrName: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityUpdateObservabilityConfigurationProject } from "@vercel/sdk/funcs/observabilityUpdateObservabilityConfigurationProject.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityUpdateObservabilityConfigurationProject(vercel, {
    projectIdOrName: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityUpdateObservabilityConfigurationProject failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.UpdateObservabilityConfigurationProjectRequest](../../models/updateobservabilityconfigurationprojectrequest.md)                                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.UpdateObservabilityConfigurationProjectResponseBody](../../models/updateobservabilityconfigurationprojectresponsebody.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| models.SDKError | 4XX, 5XX        | \*/\*           |

## ~~createObservabilityQuery~~

Runs a legacy observability metrics query for a team or project. This endpoint is deprecated. Use `POST /v1/observability/metrics` instead.

> :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="createObservabilityQuery" method="post" path="/v2/observability/query" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.createObservabilityQuery({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityCreateObservabilityQuery } from "@vercel/sdk/funcs/observabilityCreateObservabilityQuery.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityCreateObservabilityQuery(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityCreateObservabilityQuery failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.CreateObservabilityQueryRequest](../../models/createobservabilityqueryrequest.md)                                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.CreateObservabilityQueryResponseBody](../../models/createobservabilityqueryresponsebody.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| models.SDKError | 4XX, 5XX        | \*/\*           |

## ~~getObservabilitySchema~~

Lists the queryable observability metrics for a team. This endpoint is deprecated. Use `GET /v1/observability/metrics/schema` instead.

> :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getObservabilitySchema" method="get" path="/v2/observability/schema" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.getObservabilitySchema({
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityGetObservabilitySchema } from "@vercel/sdk/funcs/observabilityGetObservabilitySchema.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityGetObservabilitySchema(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityGetObservabilitySchema failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetObservabilitySchemaRequest](../../models/getobservabilityschemarequest.md)                                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetObservabilitySchemaResponseBody](../../models/getobservabilityschemaresponsebody.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| models.SDKError | 4XX, 5XX        | \*/\*           |

## ~~getObservabilitySchemaByMetricId~~

Returns the dimensions, unit, and aggregations for one or more observability metrics matching `metricId`. This endpoint is deprecated. Use `GET /v1/observability/metrics/schema` instead.

> :warning: **DEPRECATED**: This will be removed in a future release, please migrate away from it as soon as possible.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getObservabilitySchemaByMetricId" method="get" path="/v2/observability/schema/{metricId}" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.observability.getObservabilitySchemaByMetricId({
    metricId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { observabilityGetObservabilitySchemaByMetricId } from "@vercel/sdk/funcs/observabilityGetObservabilitySchemaByMetricId.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await observabilityGetObservabilitySchemaByMetricId(vercel, {
    metricId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("observabilityGetObservabilitySchemaByMetricId failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetObservabilitySchemaByMetricIdRequest](../../models/getobservabilityschemabymetricidrequest.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetObservabilitySchemaByMetricIdResponseBody[]](../../models/.md)\>**

### Errors

| Error Type      | Status Code     | Content Type    |
| --------------- | --------------- | --------------- |
| models.SDKError | 4XX, 5XX        | \*/\*           |