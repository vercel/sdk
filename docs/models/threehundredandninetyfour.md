# ThreeHundredAndNinetyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyFour } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndNinetyFour = {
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
| `action`                                                                       | [models.UserEventPayload394Action](../models/usereventpayload394action.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `awsState`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `previousStatus`                                                               | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `status`                                                                       | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `configurationId`                                                              | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `endpoint`                                                                     | [models.UserEventPayload394Endpoint](../models/usereventpayload394endpoint.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload394Scope](../models/usereventpayload394scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |