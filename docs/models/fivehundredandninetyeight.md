# FiveHundredAndNinetyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyEight } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: FiveHundredAndNinetyEight = {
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