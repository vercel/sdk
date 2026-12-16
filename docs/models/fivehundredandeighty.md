# FiveHundredAndEighty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEighty } from "@vercel/sdk/models/fivehundredandfiftytwo.js";

let value: FiveHundredAndEighty = {
  eventId: "<id>",
  occurredAt: 4969.3,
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