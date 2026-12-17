# TwoHundredAndTen

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndTen } from "@vercel/sdk/models/onehundredandseventynine.js";

let value: TwoHundredAndTen = {
  oldSsoProtection: "preview",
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