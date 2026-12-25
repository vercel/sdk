# ThreeHundredAndNinetyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyTwo } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndNinetyTwo = {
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
| `action`                                                                       | [models.UserEventPayload392Action](../models/usereventpayload392action.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `awsState`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previousStatus`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `status`                                                                       | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `configurationId`                                                              | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `endpoint`                                                                     | [models.UserEventPayload392Endpoint](../models/usereventpayload392endpoint.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload392Scope](../models/usereventpayload392scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |