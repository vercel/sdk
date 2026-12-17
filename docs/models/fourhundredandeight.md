# FourHundredAndEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndEight } from "@vercel/sdk/models/usereventpayload378configuration.js";

let value: FourHundredAndEight = {
  oldPasswordProtection: {
    deploymentType: "all_except_custom_domains",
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
| `scope`                                                                          | [models.UserEventPayload408Scope](../models/usereventpayload408scope.md)         | :heavy_check_mark:                                                               | N/A                                                                              |