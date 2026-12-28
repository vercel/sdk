# FourHundredAndEighteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndEighteen } from "@vercel/sdk/models/usereventpayload394action.js";

let value: FourHundredAndEighteen = {
  oldPasswordProtection: {
    deploymentType: "all",
  },
  passwordProtection: {
    deploymentType: "preview",
  },
  scope: "team",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `oldPasswordProtection`                                                          | [models.PayloadOldPasswordProtection](../models/payloadoldpasswordprotection.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `passwordChanged`                                                                | *boolean*                                                                        | :heavy_minus_sign:                                                               | N/A                                                                              |
| `passwordProtection`                                                             | [models.PayloadPasswordProtection](../models/payloadpasswordprotection.md)       | :heavy_check_mark:                                                               | N/A                                                                              |
| `scope`                                                                          | [models.UserEventPayload418Scope](../models/usereventpayload418scope.md)         | :heavy_check_mark:                                                               | N/A                                                                              |