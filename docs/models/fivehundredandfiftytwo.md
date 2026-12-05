# FiveHundredAndFiftyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyTwo } from "@vercel/sdk/models/webhooks.js";

let value: FiveHundredAndFiftyTwo = {
  decision: "turn_off",
  version: "<value>",
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `decision`                                             | [models.PayloadDecision](../models/payloaddecision.md) | :heavy_check_mark:                                     | N/A                                                    |
| `version`                                              | *string*                                               | :heavy_check_mark:                                     | N/A                                                    |