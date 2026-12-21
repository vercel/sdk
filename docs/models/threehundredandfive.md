# ThreeHundredAndFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFive } from "@vercel/sdk/models/twohundredandfiftytwo.js";

let value: ThreeHundredAndFive = {
  boardId: "<id>",
  channelId: "<id>",
  operationId: "<id>",
  source: "<value>",
  syncId: "<id>",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `boardId`                                                          | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `channelId`                                                        | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `environment`                                                      | *string*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `operationId`                                                      | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `projectId`                                                        | *string*                                                           | :heavy_minus_sign:                                                 | Set when a deployment asked, which a user event has no author for. |
| `source`                                                           | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `syncId`                                                           | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |