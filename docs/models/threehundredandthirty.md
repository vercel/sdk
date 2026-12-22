# ThreeHundredAndThirty

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndThirty } from "@vercel/sdk/models/usereventpayloadappliesto.js";

let value: ThreeHundredAndThirty = {
  kind: "custom",
  previousKind: "vercel",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `kind`                                                                 | [models.UserEventPayload330Kind](../models/usereventpayload330kind.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `previousKind`                                                         | [models.PreviousKind](../models/previouskind.md)                       | :heavy_check_mark:                                                     | `null` when there was no config before: a set-up, not a switch.        |
| `via`                                                                  | [models.PayloadVia](../models/payloadvia.md)                           | :heavy_minus_sign:                                                     | Only a set-up with the Vercel credential scan can come this way.       |