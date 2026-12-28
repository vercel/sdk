# FiveHundredAndEightyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyFour } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndEightyFour = {
  chatId: "<id>",
  events: [],
  inputTokens: 1239.95,
  messageId: "<id>",
  model: "Civic",
  outputTokens: 8922.59,
  timestamp: 7041.4,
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