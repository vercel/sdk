# TwoHundredAndTwelve

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndTwelve } from "@vercel/sdk/models/oldpasswordprotection2.js";

let value: TwoHundredAndTwelve = {
  oldSsoProtection: {
    deploymentType: "all_except_custom_domains",
  },
  ssoProtection: "prod_deployment_urls_and_all_previews",
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `oldSsoProtection`                     | *models.OldSsoProtection*              | :heavy_check_mark:                     | N/A                                    |
| `projectId`                            | *string*                               | :heavy_minus_sign:                     | N/A                                    |
| `projectName`                          | *string*                               | :heavy_minus_sign:                     | N/A                                    |
| `ssoProtection`                        | *models.UserEventPayloadSsoProtection* | :heavy_check_mark:                     | N/A                                    |