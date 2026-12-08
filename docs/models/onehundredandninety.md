# OneHundredAndNinety

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNinety } from "@vercel/sdk/models/onehundredandfortyseven.js";

let value: OneHundredAndNinety = {
  oldPasswordProtection: {
    deploymentType: "prod_deployment_urls_and_all_previews",
  },
  passwordProtection: {
    deploymentType: "preview",
  },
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