# FourHundredAndTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwo } from "@vercel/sdk/models/threehundredandseventyone.js";

let value: FourHundredAndTwo = {
  oldSsoProtection: null,
  scope: "organization",
  ssoProtection: {
    deploymentType: "all_except_custom_domains",
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `oldSsoProtection`                                                       | [models.PayloadOldSsoProtection](../models/payloadoldssoprotection.md)   | :heavy_check_mark:                                                       | N/A                                                                      |
| `scope`                                                                  | [models.UserEventPayload402Scope](../models/usereventpayload402scope.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `ssoProtection`                                                          | [models.PayloadSsoProtection](../models/payloadssoprotection.md)         | :heavy_check_mark:                                                       | N/A                                                                      |