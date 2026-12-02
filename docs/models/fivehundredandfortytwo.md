# FiveHundredAndFortyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyTwo } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndFortyTwo = {
  analysisId: "<id>",
  commitSha: "<value>",
  organizationId: "<id>",
  repository: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `analysisId`       | *string*           | :heavy_check_mark: | N/A                |
| `commitSha`        | *string*           | :heavy_check_mark: | N/A                |
| `organizationId`   | *string*           | :heavy_check_mark: | N/A                |
| `repository`       | *string*           | :heavy_check_mark: | N/A                |