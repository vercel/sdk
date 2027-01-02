# NinetyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { NinetyTwo } from "@vercel/sdk/models/usereventjobpayload6311provider.js";

let value: NinetyTwo = {
  drainName: "<value>",
  drainUrl: "https://whimsical-pacemaker.biz",
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `drainName`                                                                                                   | *string*                                                                                                      | :heavy_check_mark:                                                                                            | N/A                                                                                                           |
| `drainUrl`                                                                                                    | *string*                                                                                                      | :heavy_check_mark:                                                                                            | N/A                                                                                                           |
| `id`                                                                                                          | *string*                                                                                                      | :heavy_minus_sign:                                                                                            | N/A                                                                                                           |
| `integrationName`                                                                                             | *string*                                                                                                      | :heavy_minus_sign:                                                                                            | N/A                                                                                                           |
| `oidcAuthMode`                                                                                                | [models.PayloadOidcAuthMode](../models/payloadoidcauthmode.md)                                                | :heavy_minus_sign:                                                                                            | The drain's OIDC authentication mode after the update, when the mode changed; 'none' when OIDC is off.        |
| `previousOidcAuthMode`                                                                                        | [models.PreviousOidcAuthMode](../models/previousoidcauthmode.md)                                              | :heavy_minus_sign:                                                                                            | The drain's OIDC authentication mode before the update, when the mode changed; 'none' when OIDC was off.      |
| `previousStaticIp`                                                                                            | *boolean*                                                                                                     | :heavy_minus_sign:                                                                                            | Whether the drain's deliveries egressed from Vercel's static IPs before the update, when the setting changed. |
| `staticIp`                                                                                                    | *boolean*                                                                                                     | :heavy_minus_sign:                                                                                            | Whether the drain's deliveries egress from Vercel's static IPs after the update, when the setting changed.    |