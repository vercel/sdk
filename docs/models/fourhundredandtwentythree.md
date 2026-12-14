# FourHundredAndTwentyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwentyThree } from "@vercel/sdk/models/usereventpayload414provider.js";

let value: FourHundredAndTwentyThree = {
  directoryGroupId: "<id>",
  directoryId: "<id>",
  groupName: "<value>",
  next: {
    organizationPermissions: [],
    teamRoles: [
      "VIEWER_FOR_PLUS",
    ],
    teams: {},
  },
  organizationId: "<id>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `directoryGroupId`                                                             | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `directoryId`                                                                  | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `groupName`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `next`                                                                         | [models.UserEventPayload423Next](../models/usereventpayload423next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `organizationId`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload423Previous](../models/usereventpayload423previous.md) | :heavy_minus_sign:                                                             | The overwritten assignments; `null` when the upsert created the group.         |