# FiveHundredAndSeventyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyEight } from "@vercel/sdk/models/fivehundredandfifty.js";

let value: FiveHundredAndSeventyEight = {
  eventId: "<id>",
  occurredAt: 6605.28,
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