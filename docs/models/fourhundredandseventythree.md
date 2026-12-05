# FourHundredAndSeventyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSeventyThree } from "@vercel/sdk/models/fourhundredandeight.js";

let value: FourHundredAndSeventyThree = {
  accessGroup: {
    id: "<id>",
    name: "<value>",
  },
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `accessGroup`                                                                        | [models.UserEventPayload473AccessGroup](../models/usereventpayload473accessgroup.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `entitlementsAdded`                                                                  | *string*[]                                                                           | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `entitlementsRemoved`                                                                | *string*[]                                                                           | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `name`                                                                               | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `previousName`                                                                       | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `previousTeamPermissions`                                                            | *string*[]                                                                           | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `previousTeamRoles`                                                                  | *string*[]                                                                           | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `teamPermissions`                                                                    | *string*[]                                                                           | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `teamRoles`                                                                          | *string*[]                                                                           | :heavy_minus_sign:                                                                   | N/A                                                                                  |