# UpdateObservabilityMetricMetadataRequest

## Example Usage

```typescript
import { UpdateObservabilityMetricMetadataRequest } from "@vercel/sdk/models/updateobservabilitymetricmetadataop.js";

let value: UpdateObservabilityMetricMetadataRequest = {
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  metric: "abc",
  requestBody: {
    unit: "petabytes",
  },
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      | Example                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `teamId`                                                                                                         | *string*                                                                                                         | :heavy_check_mark:                                                                                               | ID of the team for this request, not its slug.                                                                   | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                                    |
| `metric`                                                                                                         | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Name of the custom metric. The `vercel.` prefix is reserved for system metrics.                                  |                                                                                                                  |
| `requestBody`                                                                                                    | [models.UpdateObservabilityMetricMetadataRequestBody](../models/updateobservabilitymetricmetadatarequestbody.md) | :heavy_check_mark:                                                                                               | Uncompressed UTF-8 JSON, up to 65,536 bytes.                                                                     |                                                                                                                  |