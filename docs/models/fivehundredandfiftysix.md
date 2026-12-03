# FiveHundredAndFiftySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftySix } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFiftySix = {
  deploymentId: "<id>",
  projectId: "<id>",
  runId: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `deploymentId`     | *string*           | :heavy_check_mark: | N/A                |
| `projectId`        | *string*           | :heavy_check_mark: | N/A                |
| `projectName`      | *string*           | :heavy_minus_sign: | N/A                |
| `runId`            | *string*           | :heavy_check_mark: | N/A                |