# FourHundredAndSeventeen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSeventeen } from "@vercel/sdk/models/usereventpayload392action.js";

let value: FourHundredAndSeventeen = {
  oldSsoProtection: {
    deploymentType: "prod_deployment_urls_and_all_previews",
  },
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
| `scope`                                                                  | [models.UserEventPayload417Scope](../models/usereventpayload417scope.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `ssoProtection`                                                          | [models.PayloadSsoProtection](../models/payloadssoprotection.md)         | :heavy_check_mark:                                                       | N/A                                                                      |