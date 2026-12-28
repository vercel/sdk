# ThreeHundredAndThirtyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirtyOne } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndThirtyOne = {
  kind: "custom",
  previousKind: null,
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `kind`                                                                 | [models.UserEventPayload331Kind](../models/usereventpayload331kind.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `previousKind`                                                         | [models.PreviousKind](../models/previouskind.md)                       | :heavy_check_mark:                                                     | `null` when there was no config before: a set-up, not a switch.        |
| `via`                                                                  | [models.PayloadVia](../models/payloadvia.md)                           | :heavy_minus_sign:                                                     | Only a set-up with the Vercel credential scan can come this way.       |