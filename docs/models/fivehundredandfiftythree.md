# FiveHundredAndFiftyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyThree } from "@vercel/sdk/models/fourhundredandninetyseven.js";

let value: FiveHundredAndFiftyThree = {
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