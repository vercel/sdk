# FiveHundredAndFortyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyThree } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFortyThree = {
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