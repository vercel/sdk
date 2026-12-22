# OneHundredAndNinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNinetyFive } from "@vercel/sdk/models/usereventpayload123type.js";

let value: OneHundredAndNinetyFive = {
  oldPasswordProtection: "prod_deployment_urls_and_all_previews",
  passwordProtection: "all_except_custom_domains",
};
```

## Fields

| Field                                       | Type                                        | Required                                    | Description                                 |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| `oldPasswordProtection`                     | *models.OldPasswordProtection*              | :heavy_check_mark:                          | N/A                                         |
| `passwordChanged`                           | *boolean*                                   | :heavy_minus_sign:                          | N/A                                         |
| `passwordProtection`                        | *models.UserEventPayloadPasswordProtection* | :heavy_check_mark:                          | N/A                                         |
| `projectId`                                 | *string*                                    | :heavy_minus_sign:                          | N/A                                         |
| `projectName`                               | *string*                                    | :heavy_minus_sign:                          | N/A                                         |