# ThreeHundredAndSeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSeven } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: ThreeHundredAndSeven = {
  boardId: "<id>",
  operationId: "<id>",
  visibility: "private",
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `boardId`                                                  | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `operationId`                                              | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `visibility`                                               | [models.PayloadVisibility](../models/payloadvisibility.md) | :heavy_check_mark:                                         | N/A                                                        |