# FiveHundredAndFifteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFifteen } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndFifteen = {
  activation: "manual",
  integrationId: "<id>",
  integrationName: "<value>",
  integrationSlug: "<value>",
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `activation`                                 | [models.Activation](../models/activation.md) | :heavy_check_mark:                           | N/A                                          |
| `integrationId`                              | *string*                                     | :heavy_check_mark:                           | N/A                                          |
| `integrationName`                            | *string*                                     | :heavy_check_mark:                           | N/A                                          |
| `integrationSlug`                            | *string*                                     | :heavy_check_mark:                           | N/A                                          |
| `revokePreviousAfterHours`                   | *number*                                     | :heavy_minus_sign:                           | N/A                                          |