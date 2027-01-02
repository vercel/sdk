# Ninety

The payload of the event, if requested.

## Example Usage

```typescript
import { Ninety } from "@vercel/sdk/models/usereventjobpayload6311provider.js";

let value: Ninety = {
  drainName: null,
  drainUrl: "https://silent-language.name",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `drainName`                                                          | *string*                                                             | :heavy_check_mark:                                                   | N/A                                                                  |
| `drainUrl`                                                           | *string*                                                             | :heavy_check_mark:                                                   | N/A                                                                  |
| `id`                                                                 | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `integrationName`                                                    | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `oidcAuthMode`                                                       | [models.OidcAuthMode](../models/oidcauthmode.md)                     | :heavy_minus_sign:                                                   | Present when the drain's deliveries authenticate with OIDC.          |
| `staticIp`                                                           | *boolean*                                                            | :heavy_minus_sign:                                                   | Present when the drain's deliveries egress from Vercel's static IPs. |