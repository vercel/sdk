# GetObservabilityMetricMetadataRequest

## Example Usage

```typescript
import { GetObservabilityMetricMetadataRequest } from "@vercel/sdk/models/getobservabilitymetricmetadataop.js";

let value: GetObservabilityMetricMetadataRequest = {
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  metric: "abc",
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     | Example                                                                         |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `teamId`                                                                        | *string*                                                                        | :heavy_check_mark:                                                              | ID of the team for this request, not its slug.                                  | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                   |
| `metric`                                                                        | *string*                                                                        | :heavy_check_mark:                                                              | Name of the custom metric. The `vercel.` prefix is reserved for system metrics. |                                                                                 |