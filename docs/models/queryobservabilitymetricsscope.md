# QueryObservabilityMetricsScope

Team and optional projects whose data the query includes.

## Example Usage

```typescript
import { QueryObservabilityMetricsScope } from "@vercel/sdk/models/queryobservabilitymetricsop.js";

let value: QueryObservabilityMetricsScope = {
  ownerId: "<id>",
};
```

## Fields

| Field                                                                                                                                                                                             | Type                                                                                                                                                                                              | Required                                                                                                                                                                                          | Description                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ownerId`                                                                                                                                                                                         | *string*                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                | ID of the team that owns the data. Must match the `teamId` query parameter.                                                                                                                       |
| `projectIds`                                                                                                                                                                                      | *string*[]                                                                                                                                                                                        | :heavy_minus_sign:                                                                                                                                                                                | IDs of the projects included in the query. Custom metrics default to all accessible projects. Some products require a project list, such as Speed Insights, which checks Plus access per project. |