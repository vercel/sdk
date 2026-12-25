# VercelCi

## Overview

### Available Operations

* [getVercelCiRepositorySettings](#getvercelcirepositorysettings) - Get Vercel CI settings for a connected repository
* [updateVercelCiRepositorySettings](#updatevercelcirepositorysettings) - Enable or disable Vercel CI for a connected repository
* [listVercelCiInvocations](#listvercelciinvocations) - List invocations for a team, optionally filtered by repository and invocation metadata
* [listVercelCiBranches](#listvercelcibranches) - List Vercel CI branch suggestions for a team
* [createVercelCiTaskAnalysis](#createvercelcitaskanalysis) - Start an asynchronous Vercel CI task analysis
* [getVercelCiTaskAnalysis](#getvercelcitaskanalysis) - Get the current status of a Vercel CI task analysis
* [createVercelCiTaskConfigurationPullRequest](#createvercelcitaskconfigurationpullrequest) - Create a GitHub pull request that adds Vercel CI tags for the completed analysis
* [listVercelCiTaskAnalysisTasks](#listvercelcitaskanalysistasks) - List discovered tasks for a completed Vercel CI task analysis
* [listVercelCiInvocationAttempts](#listvercelciinvocationattempts) - List all attempts for an invocation
* [getVercelCiInvocationTree](#getvercelciinvocationtree) - Get an invocation with its jobs and tasks
* [getVercelCiInvocation](#getvercelciinvocation) - Get a specific invocation attempt
* [retryVercelCiInvocation](#retryvercelciinvocation) - Retry a terminal Vercel CI invocation attempt
* [cancelVercelCiInvocation](#cancelvercelciinvocation) - Cancel an in-progress Vercel CI invocation attempt
* [stopVercelCiInvocation](#stopvercelciinvocation) - Stop an in-progress Vercel CI invocation attempt
* [listVercelCiJobDefinitions](#listvercelcijobdefinitions) - List job definitions for an invocation attempt
* [getVercelCiJobDefinition](#getvercelcijobdefinition) - Get a specific job definition
* [listVercelCiJobRuns](#listvercelcijobruns) - List all runs for a job definition
* [getVercelCiJobRun](#getvercelcijobrun) - Get a specific job run attempt
* [listVercelCiTaskDefinitions](#listvercelcitaskdefinitions) - List all task definitions for a job run
* [listVercelCiTaskRuns](#listvercelcitaskruns) - List task runs for a job run
* [getVercelCiInvocationLogs](#getvercelciinvocationlogs) - Get log lines for an invocation attempt
* [getVercelCiTaskLogs](#getvercelcitasklogs) - Get log lines for the tasks of an invocation attempt
* [searchVercelCiLogs](#searchvercelcilogs) - Search the setup and task logs of several invocation attempts
* [getVercelCiJobRunLogs](#getvercelcijobrunlogs) - Get log lines for a specific job run attempt
* [getVercelCiTaskRunLogs](#getvercelcitaskrunlogs) - Get log lines for a specific task run attempt

## getVercelCiRepositorySettings

Get Repository Settings

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiRepositorySettings" method="get" path="/v1/vercel-ci/repository-settings" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiRepositorySettings({
    provider: "cursor-origin",
    organizationId: "<id>",
    repository: "<value>",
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
import { vercelCiGetVercelCiRepositorySettings } from "@vercel/sdk/funcs/vercelCiGetVercelCiRepositorySettings.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiRepositorySettings(vercel, {
    provider: "cursor-origin",
    organizationId: "<id>",
    repository: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiRepositorySettings failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiRepositorySettingsRequest](../../models/getvercelcirepositorysettingsrequest.md)                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiRepositorySettingsResponseBody](../../models/getvercelcirepositorysettingsresponsebody.md)\>**

### Errors

| Error Type                                                          | Status Code                                                         | Content Type                                                        |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| models.GetVercelCiRepositorySettingsVercelCiResponseBody            | 401                                                                 | application/json                                                    |
| models.GetVercelCiRepositorySettingsVercelCiResponseResponseBody    | 403                                                                 | application/json                                                    |
| models.GetVercelCiRepositorySettingsVercelCiResponse429ResponseBody | 429                                                                 | application/json                                                    |
| models.GetVercelCiRepositorySettingsVercelCiResponse500ResponseBody | 500                                                                 | application/json                                                    |
| models.SDKError                                                     | 4XX, 5XX                                                            | \*/\*                                                               |

## updateVercelCiRepositorySettings

Update Repository Settings

### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateVercelCiRepositorySettings" method="patch" path="/v1/vercel-ci/repository-settings" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.updateVercelCiRepositorySettings({
    provider: "vercel",
    organizationId: "<id>",
    repository: "<value>",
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
import { vercelCiUpdateVercelCiRepositorySettings } from "@vercel/sdk/funcs/vercelCiUpdateVercelCiRepositorySettings.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiUpdateVercelCiRepositorySettings(vercel, {
    provider: "vercel",
    organizationId: "<id>",
    repository: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiUpdateVercelCiRepositorySettings failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.UpdateVercelCiRepositorySettingsRequest](../../models/updatevercelcirepositorysettingsrequest.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.UpdateVercelCiRepositorySettingsResponseBody](../../models/updatevercelcirepositorysettingsresponsebody.md)\>**

### Errors

| Error Type                                                             | Status Code                                                            | Content Type                                                           |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| models.UpdateVercelCiRepositorySettingsVercelCiResponseBody            | 401                                                                    | application/json                                                       |
| models.UpdateVercelCiRepositorySettingsVercelCiResponseResponseBody    | 403                                                                    | application/json                                                       |
| models.UpdateVercelCiRepositorySettingsVercelCiResponse429ResponseBody | 429                                                                    | application/json                                                       |
| models.UpdateVercelCiRepositorySettingsVercelCiResponse500ResponseBody | 500                                                                    | application/json                                                       |
| models.SDKError                                                        | 4XX, 5XX                                                               | \*/\*                                                                  |

## listVercelCiInvocations

List Invocations

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiInvocations" method="get" path="/v2/vercel-ci/invocations" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiInvocations({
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
import { vercelCiListVercelCiInvocations } from "@vercel/sdk/funcs/vercelCiListVercelCiInvocations.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiInvocations(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiInvocations failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiInvocationsRequest](../../models/listvercelciinvocationsrequest.md)                                                                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiInvocationsResponseBody](../../models/listvercelciinvocationsresponsebody.md)\>**

### Errors

| Error Type                                                    | Status Code                                                   | Content Type                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| models.ListVercelCiInvocationsVercelCiResponseBody            | 401                                                           | application/json                                              |
| models.ListVercelCiInvocationsVercelCiResponseResponseBody    | 403                                                           | application/json                                              |
| models.ListVercelCiInvocationsVercelCiResponse429ResponseBody | 429                                                           | application/json                                              |
| models.ListVercelCiInvocationsVercelCiResponse500ResponseBody | 500                                                           | application/json                                              |
| models.SDKError                                               | 4XX, 5XX                                                      | \*/\*                                                         |

## listVercelCiBranches

List branches

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiBranches" method="get" path="/v2/vercel-ci/branches" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiBranches({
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
import { vercelCiListVercelCiBranches } from "@vercel/sdk/funcs/vercelCiListVercelCiBranches.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiBranches(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiBranches failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiBranchesRequest](../../models/listvercelcibranchesrequest.md)                                                                                              | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiBranchesResponseBody](../../models/listvercelcibranchesresponsebody.md)\>**

### Errors

| Error Type                                                 | Status Code                                                | Content Type                                               |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| models.ListVercelCiBranchesVercelCiResponseBody            | 401                                                        | application/json                                           |
| models.ListVercelCiBranchesVercelCiResponseResponseBody    | 403                                                        | application/json                                           |
| models.ListVercelCiBranchesVercelCiResponse429ResponseBody | 429                                                        | application/json                                           |
| models.ListVercelCiBranchesVercelCiResponse500ResponseBody | 500                                                        | application/json                                           |
| models.SDKError                                            | 4XX, 5XX                                                   | \*/\*                                                      |

## createVercelCiTaskAnalysis

Create task analysis

### Example Usage

<!-- UsageSnippet language="typescript" operationID="createVercelCiTaskAnalysis" method="post" path="/v1/vercel-ci/task-analyses" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.createVercelCiTaskAnalysis({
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
import { vercelCiCreateVercelCiTaskAnalysis } from "@vercel/sdk/funcs/vercelCiCreateVercelCiTaskAnalysis.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiCreateVercelCiTaskAnalysis(vercel, {
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiCreateVercelCiTaskAnalysis failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.CreateVercelCiTaskAnalysisRequest](../../models/createvercelcitaskanalysisrequest.md)                                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.CreateVercelCiTaskAnalysisResponseBody](../../models/createvercelcitaskanalysisresponsebody.md)\>**

### Errors

| Error Type                                                       | Status Code                                                      | Content Type                                                     |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| models.CreateVercelCiTaskAnalysisVercelCiResponseBody            | 401                                                              | application/json                                                 |
| models.CreateVercelCiTaskAnalysisVercelCiResponseResponseBody    | 403                                                              | application/json                                                 |
| models.CreateVercelCiTaskAnalysisVercelCiResponse429ResponseBody | 429                                                              | application/json                                                 |
| models.CreateVercelCiTaskAnalysisVercelCiResponse500ResponseBody | 500                                                              | application/json                                                 |
| models.SDKError                                                  | 4XX, 5XX                                                         | \*/\*                                                            |

## getVercelCiTaskAnalysis

Get task analysis

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiTaskAnalysis" method="get" path="/v1/vercel-ci/task-analyses/{analysisId}" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiTaskAnalysis({
    analysisId: "<id>",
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
import { vercelCiGetVercelCiTaskAnalysis } from "@vercel/sdk/funcs/vercelCiGetVercelCiTaskAnalysis.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiTaskAnalysis(vercel, {
    analysisId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiTaskAnalysis failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiTaskAnalysisRequest](../../models/getvercelcitaskanalysisrequest.md)                                                                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiTaskAnalysisResponseBody](../../models/getvercelcitaskanalysisresponsebody.md)\>**

### Errors

| Error Type                                                    | Status Code                                                   | Content Type                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| models.GetVercelCiTaskAnalysisVercelCiResponseBody            | 401                                                           | application/json                                              |
| models.GetVercelCiTaskAnalysisVercelCiResponseResponseBody    | 403                                                           | application/json                                              |
| models.GetVercelCiTaskAnalysisVercelCiResponse429ResponseBody | 429                                                           | application/json                                              |
| models.GetVercelCiTaskAnalysisVercelCiResponse500ResponseBody | 500                                                           | application/json                                              |
| models.SDKError                                               | 4XX, 5XX                                                      | \*/\*                                                         |

## createVercelCiTaskConfigurationPullRequest

Create task configuration pull request

### Example Usage

<!-- UsageSnippet language="typescript" operationID="createVercelCiTaskConfigurationPullRequest" method="post" path="/v1/vercel-ci/task-analyses/{analysisId}/pull-request" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.createVercelCiTaskConfigurationPullRequest({
    analysisId: "<id>",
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
import { vercelCiCreateVercelCiTaskConfigurationPullRequest } from "@vercel/sdk/funcs/vercelCiCreateVercelCiTaskConfigurationPullRequest.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiCreateVercelCiTaskConfigurationPullRequest(vercel, {
    analysisId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiCreateVercelCiTaskConfigurationPullRequest failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.CreateVercelCiTaskConfigurationPullRequestRequest](../../models/createvercelcitaskconfigurationpullrequestrequest.md)                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.CreateVercelCiTaskConfigurationPullRequestResponseBody](../../models/createvercelcitaskconfigurationpullrequestresponsebody.md)\>**

### Errors

| Error Type                                                                       | Status Code                                                                      | Content Type                                                                     |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| models.CreateVercelCiTaskConfigurationPullRequestVercelCiResponseBody            | 401                                                                              | application/json                                                                 |
| models.CreateVercelCiTaskConfigurationPullRequestVercelCiResponseResponseBody    | 403                                                                              | application/json                                                                 |
| models.CreateVercelCiTaskConfigurationPullRequestVercelCiResponse429ResponseBody | 429                                                                              | application/json                                                                 |
| models.CreateVercelCiTaskConfigurationPullRequestVercelCiResponse500ResponseBody | 500                                                                              | application/json                                                                 |
| models.SDKError                                                                  | 4XX, 5XX                                                                         | \*/\*                                                                            |

## listVercelCiTaskAnalysisTasks

List task analysis tasks

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiTaskAnalysisTasks" method="get" path="/v1/vercel-ci/task-analyses/{analysisId}/tasks" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiTaskAnalysisTasks({
    analysisId: "<id>",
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
import { vercelCiListVercelCiTaskAnalysisTasks } from "@vercel/sdk/funcs/vercelCiListVercelCiTaskAnalysisTasks.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiTaskAnalysisTasks(vercel, {
    analysisId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiTaskAnalysisTasks failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiTaskAnalysisTasksRequest](../../models/listvercelcitaskanalysistasksrequest.md)                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiTaskAnalysisTasksResponseBody](../../models/listvercelcitaskanalysistasksresponsebody.md)\>**

### Errors

| Error Type                                                          | Status Code                                                         | Content Type                                                        |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| models.ListVercelCiTaskAnalysisTasksVercelCiResponseBody            | 401                                                                 | application/json                                                    |
| models.ListVercelCiTaskAnalysisTasksVercelCiResponseResponseBody    | 403                                                                 | application/json                                                    |
| models.ListVercelCiTaskAnalysisTasksVercelCiResponse429ResponseBody | 429                                                                 | application/json                                                    |
| models.ListVercelCiTaskAnalysisTasksVercelCiResponse500ResponseBody | 500                                                                 | application/json                                                    |
| models.SDKError                                                     | 4XX, 5XX                                                            | \*/\*                                                               |

## listVercelCiInvocationAttempts

List Invocation Attempts

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiInvocationAttempts" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiInvocationAttempts({
    invocationId: "<id>",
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
import { vercelCiListVercelCiInvocationAttempts } from "@vercel/sdk/funcs/vercelCiListVercelCiInvocationAttempts.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiInvocationAttempts(vercel, {
    invocationId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiInvocationAttempts failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiInvocationAttemptsRequest](../../models/listvercelciinvocationattemptsrequest.md)                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiInvocationAttemptsResponseBody](../../models/listvercelciinvocationattemptsresponsebody.md)\>**

### Errors

| Error Type                                                           | Status Code                                                          | Content Type                                                         |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| models.ListVercelCiInvocationAttemptsVercelCiResponseBody            | 401                                                                  | application/json                                                     |
| models.ListVercelCiInvocationAttemptsVercelCiResponseResponseBody    | 403                                                                  | application/json                                                     |
| models.ListVercelCiInvocationAttemptsVercelCiResponse429ResponseBody | 429                                                                  | application/json                                                     |
| models.ListVercelCiInvocationAttemptsVercelCiResponse500ResponseBody | 500                                                                  | application/json                                                     |
| models.SDKError                                                      | 4XX, 5XX                                                             | \*/\*                                                                |

## getVercelCiInvocationTree

Returns an invocation attempt together with every job definition, its latest job run, and the task definitions and active task runs of that job run. Defaults to the latest attempt when `attempt` is omitted. With `follow=1` the response is a newline-delimited JSON stream: a `{"type":"tree", ...}` event with the full tree is sent immediately and again whenever it changes, and a final `{"type":"end","reason":...}` event is sent when the attempt finishes (`completed`) or the stream reaches its maximum duration (`timeout`), after which clients should reconnect.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiInvocationTree" method="get" path="/v1/vercel-ci/invocations/{invocationId}/tree" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiInvocationTree({
    invocationId: "<id>",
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
import { vercelCiGetVercelCiInvocationTree } from "@vercel/sdk/funcs/vercelCiGetVercelCiInvocationTree.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiInvocationTree(vercel, {
    invocationId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiInvocationTree failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiInvocationTreeRequest](../../models/getvercelciinvocationtreerequest.md)                                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiInvocationTreeResponseBody](../../models/getvercelciinvocationtreeresponsebody.md)\>**

### Errors

| Error Type                                                      | Status Code                                                     | Content Type                                                    |
| --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| models.GetVercelCiInvocationTreeVercelCiResponseBody            | 401                                                             | application/json                                                |
| models.GetVercelCiInvocationTreeVercelCiResponseResponseBody    | 403                                                             | application/json                                                |
| models.GetVercelCiInvocationTreeVercelCiResponse429ResponseBody | 429                                                             | application/json                                                |
| models.GetVercelCiInvocationTreeVercelCiResponse500ResponseBody | 500                                                             | application/json                                                |
| models.SDKError                                                 | 4XX, 5XX                                                        | \*/\*                                                           |

## getVercelCiInvocation

Get Invocation

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiInvocation" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiInvocation({
    invocationId: "<id>",
    attempt: "<value>",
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
import { vercelCiGetVercelCiInvocation } from "@vercel/sdk/funcs/vercelCiGetVercelCiInvocation.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiInvocation(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiInvocation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiInvocationRequest](../../models/getvercelciinvocationrequest.md)                                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiInvocationResponseBody](../../models/getvercelciinvocationresponsebody.md)\>**

### Errors

| Error Type                                                  | Status Code                                                 | Content Type                                                |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| models.GetVercelCiInvocationVercelCiResponseBody            | 401                                                         | application/json                                            |
| models.GetVercelCiInvocationVercelCiResponseResponseBody    | 403                                                         | application/json                                            |
| models.GetVercelCiInvocationVercelCiResponse429ResponseBody | 429                                                         | application/json                                            |
| models.GetVercelCiInvocationVercelCiResponse500ResponseBody | 500                                                         | application/json                                            |
| models.SDKError                                             | 4XX, 5XX                                                    | \*/\*                                                       |

## retryVercelCiInvocation

Retry Invocation

### Example Usage

<!-- UsageSnippet language="typescript" operationID="retryVercelCiInvocation" method="post" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/retry" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.retryVercelCiInvocation({
    invocationId: "<id>",
    attempt: "<value>",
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
import { vercelCiRetryVercelCiInvocation } from "@vercel/sdk/funcs/vercelCiRetryVercelCiInvocation.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiRetryVercelCiInvocation(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiRetryVercelCiInvocation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.RetryVercelCiInvocationRequest](../../models/retryvercelciinvocationrequest.md)                                                                                        | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.RetryVercelCiInvocationResponseBody](../../models/retryvercelciinvocationresponsebody.md)\>**

### Errors

| Error Type                                                    | Status Code                                                   | Content Type                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| models.RetryVercelCiInvocationVercelCiResponseBody            | 401                                                           | application/json                                              |
| models.RetryVercelCiInvocationVercelCiResponseResponseBody    | 403                                                           | application/json                                              |
| models.RetryVercelCiInvocationVercelCiResponse429ResponseBody | 429                                                           | application/json                                              |
| models.RetryVercelCiInvocationVercelCiResponse500ResponseBody | 500                                                           | application/json                                              |
| models.SDKError                                               | 4XX, 5XX                                                      | \*/\*                                                         |

## cancelVercelCiInvocation

Cancel Invocation No new work starts. Work that is already running finishes and keeps its result.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="cancelVercelCiInvocation" method="post" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/cancel" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.cancelVercelCiInvocation({
    invocationId: "<id>",
    attempt: "1123",
    slug: "my-team-url-slug",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { vercelCiCancelVercelCiInvocation } from "@vercel/sdk/funcs/vercelCiCancelVercelCiInvocation.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiCancelVercelCiInvocation(vercel, {
    invocationId: "<id>",
    attempt: "1123",
    slug: "my-team-url-slug",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiCancelVercelCiInvocation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.CancelVercelCiInvocationRequest](../../models/cancelvercelciinvocationrequest.md)                                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.CancelVercelCiInvocationResponseBody](../../models/cancelvercelciinvocationresponsebody.md)\>**

### Errors

| Error Type                                                     | Status Code                                                    | Content Type                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| models.CancelVercelCiInvocationVercelCiResponseBody            | 401                                                            | application/json                                               |
| models.CancelVercelCiInvocationVercelCiResponseResponseBody    | 403                                                            | application/json                                               |
| models.CancelVercelCiInvocationVercelCiResponse429ResponseBody | 429                                                            | application/json                                               |
| models.CancelVercelCiInvocationVercelCiResponse500ResponseBody | 500                                                            | application/json                                               |
| models.SDKError                                                | 4XX, 5XX                                                       | \*/\*                                                          |

## stopVercelCiInvocation

Stop Invocation No new work starts, and commands that are running are interrupted.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="stopVercelCiInvocation" method="post" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/stop" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.stopVercelCiInvocation({
    invocationId: "<id>",
    attempt: "1123",
    slug: "my-team-url-slug",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { VercelCore } from "@vercel/sdk/core.js";
import { vercelCiStopVercelCiInvocation } from "@vercel/sdk/funcs/vercelCiStopVercelCiInvocation.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiStopVercelCiInvocation(vercel, {
    invocationId: "<id>",
    attempt: "1123",
    slug: "my-team-url-slug",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiStopVercelCiInvocation failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.StopVercelCiInvocationRequest](../../models/stopvercelciinvocationrequest.md)                                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.StopVercelCiInvocationResponseBody](../../models/stopvercelciinvocationresponsebody.md)\>**

### Errors

| Error Type                                                   | Status Code                                                  | Content Type                                                 |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| models.StopVercelCiInvocationVercelCiResponseBody            | 401                                                          | application/json                                             |
| models.StopVercelCiInvocationVercelCiResponseResponseBody    | 403                                                          | application/json                                             |
| models.StopVercelCiInvocationVercelCiResponse429ResponseBody | 429                                                          | application/json                                             |
| models.StopVercelCiInvocationVercelCiResponse500ResponseBody | 500                                                          | application/json                                             |
| models.SDKError                                              | 4XX, 5XX                                                     | \*/\*                                                        |

## listVercelCiJobDefinitions

List Job Definitions

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiJobDefinitions" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiJobDefinitions({
    invocationId: "<id>",
    attempt: "<value>",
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
import { vercelCiListVercelCiJobDefinitions } from "@vercel/sdk/funcs/vercelCiListVercelCiJobDefinitions.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiJobDefinitions(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiJobDefinitions failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiJobDefinitionsRequest](../../models/listvercelcijobdefinitionsrequest.md)                                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiJobDefinitionsResponseBody](../../models/listvercelcijobdefinitionsresponsebody.md)\>**

### Errors

| Error Type                                                       | Status Code                                                      | Content Type                                                     |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| models.ListVercelCiJobDefinitionsVercelCiResponseBody            | 401                                                              | application/json                                                 |
| models.ListVercelCiJobDefinitionsVercelCiResponseResponseBody    | 403                                                              | application/json                                                 |
| models.ListVercelCiJobDefinitionsVercelCiResponse429ResponseBody | 429                                                              | application/json                                                 |
| models.ListVercelCiJobDefinitionsVercelCiResponse500ResponseBody | 500                                                              | application/json                                                 |
| models.SDKError                                                  | 4XX, 5XX                                                         | \*/\*                                                            |

## getVercelCiJobDefinition

Get Job Definition

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiJobDefinition" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiJobDefinition({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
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
import { vercelCiGetVercelCiJobDefinition } from "@vercel/sdk/funcs/vercelCiGetVercelCiJobDefinition.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiJobDefinition(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiJobDefinition failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiJobDefinitionRequest](../../models/getvercelcijobdefinitionrequest.md)                                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiJobDefinitionResponseBody](../../models/getvercelcijobdefinitionresponsebody.md)\>**

### Errors

| Error Type                                                     | Status Code                                                    | Content Type                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| models.GetVercelCiJobDefinitionVercelCiResponseBody            | 401                                                            | application/json                                               |
| models.GetVercelCiJobDefinitionVercelCiResponseResponseBody    | 403                                                            | application/json                                               |
| models.GetVercelCiJobDefinitionVercelCiResponse429ResponseBody | 429                                                            | application/json                                               |
| models.GetVercelCiJobDefinitionVercelCiResponse500ResponseBody | 500                                                            | application/json                                               |
| models.SDKError                                                | 4XX, 5XX                                                       | \*/\*                                                          |

## listVercelCiJobRuns

List Job Runs

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiJobRuns" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}/runs" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiJobRuns({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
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
import { vercelCiListVercelCiJobRuns } from "@vercel/sdk/funcs/vercelCiListVercelCiJobRuns.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiJobRuns(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiJobRuns failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiJobRunsRequest](../../models/listvercelcijobrunsrequest.md)                                                                                                | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiJobRunsResponseBody](../../models/listvercelcijobrunsresponsebody.md)\>**

### Errors

| Error Type                                                | Status Code                                               | Content Type                                              |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| models.ListVercelCiJobRunsVercelCiResponseBody            | 401                                                       | application/json                                          |
| models.ListVercelCiJobRunsVercelCiResponseResponseBody    | 403                                                       | application/json                                          |
| models.ListVercelCiJobRunsVercelCiResponse429ResponseBody | 429                                                       | application/json                                          |
| models.ListVercelCiJobRunsVercelCiResponse500ResponseBody | 500                                                       | application/json                                          |
| models.SDKError                                           | 4XX, 5XX                                                  | \*/\*                                                     |

## getVercelCiJobRun

Get Job Run

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiJobRun" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}/runs/{runAttempt}" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiJobRun({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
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
import { vercelCiGetVercelCiJobRun } from "@vercel/sdk/funcs/vercelCiGetVercelCiJobRun.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiJobRun(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiJobRun failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiJobRunRequest](../../models/getvercelcijobrunrequest.md)                                                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiJobRunResponseBody](../../models/getvercelcijobrunresponsebody.md)\>**

### Errors

| Error Type                                              | Status Code                                             | Content Type                                            |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| models.GetVercelCiJobRunVercelCiResponseBody            | 401                                                     | application/json                                        |
| models.GetVercelCiJobRunVercelCiResponseResponseBody    | 403                                                     | application/json                                        |
| models.GetVercelCiJobRunVercelCiResponse429ResponseBody | 429                                                     | application/json                                        |
| models.GetVercelCiJobRunVercelCiResponse500ResponseBody | 500                                                     | application/json                                        |
| models.SDKError                                         | 4XX, 5XX                                                | \*/\*                                                   |

## listVercelCiTaskDefinitions

List Task Definitions

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiTaskDefinitions" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}/runs/{runAttempt}/task-definitions" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiTaskDefinitions({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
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
import { vercelCiListVercelCiTaskDefinitions } from "@vercel/sdk/funcs/vercelCiListVercelCiTaskDefinitions.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiTaskDefinitions(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiTaskDefinitions failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiTaskDefinitionsRequest](../../models/listvercelcitaskdefinitionsrequest.md)                                                                                | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiTaskDefinitionsResponseBody](../../models/listvercelcitaskdefinitionsresponsebody.md)\>**

### Errors

| Error Type                                                        | Status Code                                                       | Content Type                                                      |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| models.ListVercelCiTaskDefinitionsVercelCiResponseBody            | 401                                                               | application/json                                                  |
| models.ListVercelCiTaskDefinitionsVercelCiResponseResponseBody    | 403                                                               | application/json                                                  |
| models.ListVercelCiTaskDefinitionsVercelCiResponse429ResponseBody | 429                                                               | application/json                                                  |
| models.ListVercelCiTaskDefinitionsVercelCiResponse500ResponseBody | 500                                                               | application/json                                                  |
| models.SDKError                                                   | 4XX, 5XX                                                          | \*/\*                                                             |

## listVercelCiTaskRuns

List Task Runs

### Example Usage

<!-- UsageSnippet language="typescript" operationID="listVercelCiTaskRuns" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}/runs/{runAttempt}/task-runs" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.listVercelCiTaskRuns({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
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
import { vercelCiListVercelCiTaskRuns } from "@vercel/sdk/funcs/vercelCiListVercelCiTaskRuns.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiListVercelCiTaskRuns(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiListVercelCiTaskRuns failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.ListVercelCiTaskRunsRequest](../../models/listvercelcitaskrunsrequest.md)                                                                                              | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListVercelCiTaskRunsResponseBody](../../models/listvercelcitaskrunsresponsebody.md)\>**

### Errors

| Error Type                                                 | Status Code                                                | Content Type                                               |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| models.ListVercelCiTaskRunsVercelCiResponseBody            | 401                                                        | application/json                                           |
| models.ListVercelCiTaskRunsVercelCiResponseResponseBody    | 403                                                        | application/json                                           |
| models.ListVercelCiTaskRunsVercelCiResponse429ResponseBody | 429                                                        | application/json                                           |
| models.ListVercelCiTaskRunsVercelCiResponse500ResponseBody | 500                                                        | application/json                                           |
| models.SDKError                                            | 4XX, 5XX                                                   | \*/\*                                                      |

## getVercelCiInvocationLogs

Get Invocation Logs

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiInvocationLogs" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/logs" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiInvocationLogs({
    invocationId: "<id>",
    attempt: "<value>",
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
import { vercelCiGetVercelCiInvocationLogs } from "@vercel/sdk/funcs/vercelCiGetVercelCiInvocationLogs.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiInvocationLogs(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiInvocationLogs failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiInvocationLogsRequest](../../models/getvercelciinvocationlogsrequest.md)                                                                                    | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiInvocationLogsResponseBody](../../models/getvercelciinvocationlogsresponsebody.md)\>**

### Errors

| Error Type                                                      | Status Code                                                     | Content Type                                                    |
| --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| models.GetVercelCiInvocationLogsVercelCiResponseBody            | 401                                                             | application/json                                                |
| models.GetVercelCiInvocationLogsVercelCiResponseResponseBody    | 403                                                             | application/json                                                |
| models.GetVercelCiInvocationLogsVercelCiResponse429ResponseBody | 429                                                             | application/json                                                |
| models.GetVercelCiInvocationLogsVercelCiResponse500ResponseBody | 500                                                             | application/json                                                |
| models.SDKError                                                 | 4XX, 5XX                                                        | \*/\*                                                           |

## getVercelCiTaskLogs

Returns log lines for the tasks of an invocation attempt in a single request, grouped by task. Tasks can be narrowed by name and by conclusion, for example `conclusion=failed` to fetch only the logs of failed tasks. With `search`, every matching task is searched at once and only tasks with matching lines are returned. Without `search`, a task restored from the remote cache returns the log of the run that produced the cache entry.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiTaskLogs" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/task-logs" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiTaskLogs({
    invocationId: "<id>",
    attempt: "<value>",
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
import { vercelCiGetVercelCiTaskLogs } from "@vercel/sdk/funcs/vercelCiGetVercelCiTaskLogs.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiTaskLogs(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiTaskLogs failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiTaskLogsRequest](../../models/getvercelcitasklogsrequest.md)                                                                                                | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiTaskLogsResponseBody](../../models/getvercelcitasklogsresponsebody.md)\>**

### Errors

| Error Type                                                | Status Code                                               | Content Type                                              |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| models.GetVercelCiTaskLogsVercelCiResponseBody            | 401                                                       | application/json                                          |
| models.GetVercelCiTaskLogsVercelCiResponseResponseBody    | 403                                                       | application/json                                          |
| models.GetVercelCiTaskLogsVercelCiResponse429ResponseBody | 429                                                       | application/json                                          |
| models.GetVercelCiTaskLogsVercelCiResponse500ResponseBody | 500                                                       | application/json                                          |
| models.SDKError                                           | 4XX, 5XX                                                  | \*/\*                                                     |

## searchVercelCiLogs

Searches the setup and task logs of up to 50 invocation attempts at once, for example the most recent runs of a branch from `GET /v2/vercel-ci/invocations`. Only invocations and tasks with matching lines are returned, and `setup` is present only when a setup line matches. When more than 1000 lines match across setup and task logs, the newest are kept.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="searchVercelCiLogs" method="get" path="/v1/vercel-ci/log-search" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.searchVercelCiLogs({
    invocation: [
      "<value 1>",
      "<value 2>",
    ],
    search: "<value>",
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
import { vercelCiSearchVercelCiLogs } from "@vercel/sdk/funcs/vercelCiSearchVercelCiLogs.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiSearchVercelCiLogs(vercel, {
    invocation: [
      "<value 1>",
      "<value 2>",
    ],
    search: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiSearchVercelCiLogs failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.SearchVercelCiLogsRequest](../../models/searchvercelcilogsrequest.md)                                                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.SearchVercelCiLogsResponseBody](../../models/searchvercelcilogsresponsebody.md)\>**

### Errors

| Error Type                                               | Status Code                                              | Content Type                                             |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| models.SearchVercelCiLogsVercelCiResponseBody            | 401                                                      | application/json                                         |
| models.SearchVercelCiLogsVercelCiResponseResponseBody    | 403                                                      | application/json                                         |
| models.SearchVercelCiLogsVercelCiResponse429ResponseBody | 429                                                      | application/json                                         |
| models.SearchVercelCiLogsVercelCiResponse500ResponseBody | 500                                                      | application/json                                         |
| models.SDKError                                          | 4XX, 5XX                                                 | \*/\*                                                    |

## getVercelCiJobRunLogs

Get Job Run Logs

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiJobRunLogs" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}/runs/{runAttempt}/logs" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiJobRunLogs({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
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
import { vercelCiGetVercelCiJobRunLogs } from "@vercel/sdk/funcs/vercelCiGetVercelCiJobRunLogs.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiJobRunLogs(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiJobRunLogs failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiJobRunLogsRequest](../../models/getvercelcijobrunlogsrequest.md)                                                                                            | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiJobRunLogsResponseBody](../../models/getvercelcijobrunlogsresponsebody.md)\>**

### Errors

| Error Type                                                  | Status Code                                                 | Content Type                                                |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| models.GetVercelCiJobRunLogsVercelCiResponseBody            | 401                                                         | application/json                                            |
| models.GetVercelCiJobRunLogsVercelCiResponseResponseBody    | 403                                                         | application/json                                            |
| models.GetVercelCiJobRunLogsVercelCiResponse429ResponseBody | 429                                                         | application/json                                            |
| models.GetVercelCiJobRunLogsVercelCiResponse500ResponseBody | 500                                                         | application/json                                            |
| models.SDKError                                             | 4XX, 5XX                                                    | \*/\*                                                       |

## getVercelCiTaskRunLogs

Get Task Run Logs With `follow=1` the response is a newline-delimited JSON stream of log lines that ends once the task run has finished and its logs are flushed, or when the stream reaches its maximum duration. A task run restored from the remote cache returns the log of the run that produced the cache entry, timestamped when the cached run completed.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="getVercelCiTaskRunLogs" method="get" path="/v1/vercel-ci/invocations/{invocationId}/attempts/{attempt}/job-definitions/{jobDefinitionId}/runs/{runAttempt}/task-definitions/{taskDefinitionId}/runs/{taskRunAttempt}/logs" -->
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.vercelCi.getVercelCiTaskRunLogs({
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
    taskDefinitionId: "<id>",
    taskRunAttempt: "<value>",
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
import { vercelCiGetVercelCiTaskRunLogs } from "@vercel/sdk/funcs/vercelCiGetVercelCiTaskRunLogs.js";

// Use `VercelCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const vercel = new VercelCore({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const res = await vercelCiGetVercelCiTaskRunLogs(vercel, {
    invocationId: "<id>",
    attempt: "<value>",
    jobDefinitionId: "<id>",
    runAttempt: "<value>",
    taskDefinitionId: "<id>",
    taskRunAttempt: "<value>",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("vercelCiGetVercelCiTaskRunLogs failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.GetVercelCiTaskRunLogsRequest](../../models/getvercelcitaskrunlogsrequest.md)                                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetVercelCiTaskRunLogsResponseBody](../../models/getvercelcitaskrunlogsresponsebody.md)\>**

### Errors

| Error Type                                                   | Status Code                                                  | Content Type                                                 |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| models.GetVercelCiTaskRunLogsVercelCiResponseBody            | 401                                                          | application/json                                             |
| models.GetVercelCiTaskRunLogsVercelCiResponseResponseBody    | 403                                                          | application/json                                             |
| models.GetVercelCiTaskRunLogsVercelCiResponse429ResponseBody | 429                                                          | application/json                                             |
| models.GetVercelCiTaskRunLogsVercelCiResponse500ResponseBody | 500                                                          | application/json                                             |
| models.SDKError                                              | 4XX, 5XX                                                     | \*/\*                                                        |