# FiveHundredAndFiftyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyNine } from "@vercel/sdk/models/fivehundredandfifty.js";

let value: FiveHundredAndFiftyNine = {
  chatId: "<id>",
  events: [],
  inputTokens: 4161.04,
  messageId: "<id>",
  model: "Grand Cherokee",
  outputTokens: 8254.75,
  timestamp: 3984.38,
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