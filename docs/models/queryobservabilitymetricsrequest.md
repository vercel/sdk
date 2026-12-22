# QueryObservabilityMetricsRequest

## Example Usage

```typescript
import { QueryObservabilityMetricsRequest } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsRequest = {
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  requestBody: {
    bucketSeconds: 300,
    calendarBucket: {
      unit: "month",
      count: 5963.36,
      timezone: "America/New_York",
    },
    groupBy: [
      "route",
    ],
    filter: "requestHostname:\"app.example.com:443\"",
    metrics: {
      "key": {
        metric: "<value>",
        aggregation: "unique",
        dimensions: [
          "<value 1>",
          "<value 2>",
        ],
      },
    },
    scope: {
      ownerId: "<id>",
    },
    timeRange: {
      start: new Date("2026-01-15T14:36:25.213Z"),
      end: new Date("2025-05-28T22:27:27.167Z"),
    },
  },
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      | Example                                                                                          |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `teamId`                                                                                         | *string*                                                                                         | :heavy_check_mark:                                                                               | ID of the team for this request, not its slug.                                                   | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                    |
| `requestBody`                                                                                    | [models.QueryObservabilityMetricsRequestBody](../models/queryobservabilitymetricsrequestbody.md) | :heavy_check_mark:                                                                               | Uncompressed UTF-8 JSON, up to 65,536 bytes.                                                     |                                                                                                  |