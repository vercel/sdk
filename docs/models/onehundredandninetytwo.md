# OneHundredAndNinetyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNinetyTwo } from "@vercel/sdk/models/onehundredandseventynine.js";

let value: OneHundredAndNinetyTwo = {
  oldPasswordProtection: "all_except_custom_domains",
  passwordProtection: "preview",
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