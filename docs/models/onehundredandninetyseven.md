# OneHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNinetySeven } from "@vercel/sdk/models/usereventpayloadkind.js";

let value: OneHundredAndNinetySeven = {
  oldPasswordProtection: {
    deploymentType: "all",
  },
  passwordProtection: "all",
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