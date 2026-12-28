# FiveHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetySeven } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndNinetySeven = {
  automationId: "<id>",
  outcome: "partial",
  planTemplateId: "<id>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `automationId`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `outcome`                                                              | [models.UserEventPayloadOutcome](../models/usereventpayloadoutcome.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `planTemplateId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |