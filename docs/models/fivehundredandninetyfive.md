# FiveHundredAndNinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyFive } from "@vercel/sdk/models/fivehundredandseventyeight.js";

let value: FiveHundredAndNinetyFive = {
  automationId: "<id>",
  outcome: "revoked",
  planTemplateId: "<id>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `automationId`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `outcome`                                                              | [models.UserEventPayloadOutcome](../models/usereventpayloadoutcome.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `planTemplateId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |