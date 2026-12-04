# FiftyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiftyTwo } from "@vercel/sdk/models/previousbudget.js";

let value: FiftyTwo = {
  enabled: true,
  mode: "enforce",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `enabled`                                                            | *boolean*                                                            | :heavy_check_mark:                                                   | N/A                                                                  |
| `mode`                                                               | [models.UserEventPayload52Mode](../models/usereventpayload52mode.md) | :heavy_check_mark:                                                   | N/A                                                                  |