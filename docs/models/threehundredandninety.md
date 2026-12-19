# ThreeHundredAndNinety

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinety } from "@vercel/sdk/models/threehundredandeightynine.js";

let value: ThreeHundredAndNinety = {
  action: "reject",
  awsState: "<value>",
  previousStatus: "<value>",
  status: "<value>",
  configurationId: "<id>",
  endpoint: {
    id: "<id>",
    name: "<value>",
  },
  scope: "network",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `action`                                                                       | [models.UserEventPayload390Action](../models/usereventpayload390action.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `awsState`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previousStatus`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `status`                                                                       | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `configurationId`                                                              | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `endpoint`                                                                     | [models.UserEventPayload390Endpoint](../models/usereventpayload390endpoint.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload390Scope](../models/usereventpayload390scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |