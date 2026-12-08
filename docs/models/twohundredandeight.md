# TwoHundredAndEight

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndEight } from "@vercel/sdk/models/onehundredandfortyseven.js";

let value: TwoHundredAndEight = {
  oldSsoProtection: "all",
  ssoProtection: null,
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `oldSsoProtection`                     | *models.OldSsoProtection*              | :heavy_check_mark:                     | N/A                                    |
| `projectId`                            | *string*                               | :heavy_minus_sign:                     | N/A                                    |
| `projectName`                          | *string*                               | :heavy_minus_sign:                     | N/A                                    |
| `ssoProtection`                        | *models.UserEventPayloadSsoProtection* | :heavy_check_mark:                     | N/A                                    |