# FourHundred

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundred } from "@vercel/sdk/models/threehundredandsixtyeight.js";

let value: FourHundred = {
  oldPasswordProtection: {
    deploymentType: "preview",
  },
  passwordProtection: {
    deploymentType: "all",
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
| `scope`                                                                          | [models.UserEventPayload400Scope](../models/usereventpayload400scope.md)         | :heavy_check_mark:                                                               | N/A                                                                              |