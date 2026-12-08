# FiveHundredAndSixtyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyFive } from "@vercel/sdk/models/fivehundredandthirtytwo.js";

let value: FiveHundredAndSixtyFive = {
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