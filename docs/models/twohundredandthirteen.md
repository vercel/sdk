# TwoHundredAndThirteen

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndThirteen } from "@vercel/sdk/models/usereventpayload196next.js";

let value: TwoHundredAndThirteen = {
  oldSsoProtection: {
    deploymentType: "preview",
  },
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