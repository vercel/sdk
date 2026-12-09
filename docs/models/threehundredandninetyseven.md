# ThreeHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetySeven } from "@vercel/sdk/models/threehundredandfiftynine.js";

let value: ThreeHundredAndNinetySeven = {
  oldPasswordProtection: {
    deploymentType: "prod_deployment_urls_and_all_previews",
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
| `scope`                                                                          | [models.UserEventPayload397Scope](../models/usereventpayload397scope.md)         | :heavy_check_mark:                                                               | N/A                                                                              |