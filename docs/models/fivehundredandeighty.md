# FiveHundredAndEighty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEighty } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: FiveHundredAndEighty = {
  chatId: "<id>",
  events: [],
  inputTokens: 3847.94,
  messageId: "<id>",
  model: "Mustang",
  outputTokens: 172.23,
  timestamp: 5670.12,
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