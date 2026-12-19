# FiveHundredAndSixty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixty } from "@vercel/sdk/models/fivehundredandfour.js";

let value: FiveHundredAndSixty = {
  alertType: "<value>",
  groupId: "<id>",
  projectId: "<id>",
  destinations: {},
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `alertType`                                                    | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `groupId`                                                      | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `projectId`                                                    | *string*                                                       | :heavy_check_mark:                                             | N/A                                                            |
| `severity`                                                     | *string*                                                       | :heavy_minus_sign:                                             | N/A                                                            |
| `destinations`                                                 | [models.PayloadDestinations](../models/payloaddestinations.md) | :heavy_check_mark:                                             | N/A                                                            |
| `title`                                                        | *string*                                                       | :heavy_minus_sign:                                             | N/A                                                            |