# SixHundredAndFive

The payload of the event, if requested.

## Example Usage

```typescript
import { SixHundredAndFive } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: SixHundredAndFive = {
  eventId: "<id>",
  occurredAt: 4110.77,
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