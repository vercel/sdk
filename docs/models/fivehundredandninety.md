# FiveHundredAndNinety

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinety } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: FiveHundredAndNinety = {
  eventId: "<id>",
  occurredAt: 6750.43,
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