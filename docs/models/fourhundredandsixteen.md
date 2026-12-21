# FourHundredAndSixteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSixteen } from "@vercel/sdk/models/threehundredandninetyone.js";

let value: FourHundredAndSixteen = {
  oldSsoProtection: {
    deploymentType: "all",
  },
  scope: "organization",
  ssoProtection: {
    deploymentType: "preview",
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `oldSsoProtection`                                                       | [models.PayloadOldSsoProtection](../models/payloadoldssoprotection.md)   | :heavy_check_mark:                                                       | N/A                                                                      |
| `scope`                                                                  | [models.UserEventPayload416Scope](../models/usereventpayload416scope.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `ssoProtection`                                                          | [models.PayloadSsoProtection](../models/payloadssoprotection.md)         | :heavy_check_mark:                                                       | N/A                                                                      |