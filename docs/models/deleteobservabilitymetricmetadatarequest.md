# DeleteObservabilityMetricMetadataRequest

## Example Usage

```typescript
import { DeleteObservabilityMetricMetadataRequest } from "@vercel/sdk/models/deleteobservabilitymetricmetadataop.js";

let value: DeleteObservabilityMetricMetadataRequest = {
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  metric: "abc",
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     | Example                                                                         |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `teamId`                                                                        | *string*                                                                        | :heavy_check_mark:                                                              | ID of the team for this request, not its slug.                                  | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                   |
| `metric`                                                                        | *string*                                                                        | :heavy_check_mark:                                                              | Name of the custom metric. The `vercel.` prefix is reserved for system metrics. |                                                                                 |