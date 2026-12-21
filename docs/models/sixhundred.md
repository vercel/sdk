# SixHundred

The payload of the event, if requested.

## Example Usage

```typescript
import { SixHundred } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: SixHundred = {
  eventId: "<id>",
  occurredAt: 3086.52,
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