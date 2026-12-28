# TwoHundredAndFifteen

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndFifteen } from "@vercel/sdk/models/usereventpayload198next.js";

let value: TwoHundredAndFifteen = {
  oldSsoProtection: "prod_deployment_urls_and_all_previews",
  ssoProtection: {
    deploymentType: "all_except_custom_domains",
  },
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `oldSsoProtection`                     | *models.OldSsoProtection*              | :heavy_check_mark:                     | N/A                                    |
| `projectId`                            | *string*                               | :heavy_minus_sign:                     | N/A                                    |
| `projectName`                          | *string*                               | :heavy_minus_sign:                     | N/A                                    |
| `ssoProtection`                        | *models.UserEventPayloadSsoProtection* | :heavy_check_mark:                     | N/A                                    |