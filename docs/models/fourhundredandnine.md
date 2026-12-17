# FourHundredAndNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNine } from "@vercel/sdk/models/usereventpayload378configuration.js";

let value: FourHundredAndNine = {
  oldSsoProtection: {
    deploymentType: "preview",
  },
  scope: "organization",
  ssoProtection: {
    deploymentType: "prod_deployment_urls_and_all_previews",
  },
};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `oldSsoProtection`                                                       | [models.PayloadOldSsoProtection](../models/payloadoldssoprotection.md)   | :heavy_check_mark:                                                       | N/A                                                                      |
| `scope`                                                                  | [models.UserEventPayload409Scope](../models/usereventpayload409scope.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `ssoProtection`                                                          | [models.PayloadSsoProtection](../models/payloadssoprotection.md)         | :heavy_check_mark:                                                       | N/A                                                                      |