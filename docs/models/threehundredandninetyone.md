# ThreeHundredAndNinetyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyOne } from "@vercel/sdk/models/threehundredandninetyone.js";

let value: ThreeHundredAndNinetyOne = {
  action: "accept",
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
| `action`                                                                       | [models.UserEventPayload391Action](../models/usereventpayload391action.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `awsState`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previousStatus`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `status`                                                                       | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `configurationId`                                                              | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `endpoint`                                                                     | [models.UserEventPayload391Endpoint](../models/usereventpayload391endpoint.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload391Scope](../models/usereventpayload391scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |