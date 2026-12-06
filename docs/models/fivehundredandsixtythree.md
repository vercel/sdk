# FiveHundredAndSixtyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyThree } from "@vercel/sdk/models/fivehundredandthirtyone.js";

let value: FiveHundredAndSixtyThree = {
  eventId: "<id>",
  occurredAt: 3943.68,
  projectId: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `eventId`          | *string*           | :heavy_check_mark: | N/A                |
| `occurredAt`       | *number*           | :heavy_check_mark: | N/A                |
| `projectId`        | *string*           | :heavy_check_mark: | N/A                |
| `projectName`      | *string*           | :heavy_minus_sign: | N/A                |