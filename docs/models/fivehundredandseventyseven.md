# FiveHundredAndSeventySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventySeven } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: FiveHundredAndSeventySeven = {
  chatId: "<id>",
  events: [],
  inputTokens: 2602.6,
  messageId: "<id>",
  model: "Impala",
  outputTokens: 2316.85,
  timestamp: 5541.71,
  useCase: "<value>",
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `chatId`                               | *string*                               | :heavy_check_mark:                     | N/A                                    |
| `events`                               | [models.Events](../models/events.md)[] | :heavy_check_mark:                     | N/A                                    |
| `inputTokens`                          | *number*                               | :heavy_check_mark:                     | N/A                                    |
| `messageId`                            | *string*                               | :heavy_check_mark:                     | N/A                                    |
| `model`                                | *string*                               | :heavy_check_mark:                     | N/A                                    |
| `outputTokens`                         | *number*                               | :heavy_check_mark:                     | N/A                                    |
| `timestamp`                            | *number*                               | :heavy_check_mark:                     | N/A                                    |
| `useCase`                              | *string*                               | :heavy_check_mark:                     | N/A                                    |