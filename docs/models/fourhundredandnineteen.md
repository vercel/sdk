# FourHundredAndNineteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndNineteen } from "@vercel/sdk/models/usereventpayload394action.js";

let value: FourHundredAndNineteen = {
  oldSsoProtection: {
    deploymentType: "all_except_custom_domains",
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
| `scope`                                                                  | [models.UserEventPayload419Scope](../models/usereventpayload419scope.md) | :heavy_check_mark:                                                       | N/A                                                                      |
| `ssoProtection`                                                          | [models.PayloadSsoProtection](../models/payloadssoprotection.md)         | :heavy_check_mark:                                                       | N/A                                                                      |