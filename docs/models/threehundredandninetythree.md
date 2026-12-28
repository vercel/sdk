# ThreeHundredAndNinetyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyThree } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndNinetyThree = {
  action: "reject",
  awsState: "<value>",
  previousStatus: "<value>",
  status: "<value>",
  endpoint: {
    id: "<id>",
    name: "<value>",
  },
  projectId: "<id>",
  scope: "project",
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `action`                                                                   | [models.UserEventPayload393Action](../models/usereventpayload393action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `awsState`                                                                 | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousStatus`                                                           | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `status`                                                                   | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `endpoint`                                                                 | [models.UserEventPayloadEndpoint](../models/usereventpayloadendpoint.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `scope`                                                                    | [models.UserEventPayload393Scope](../models/usereventpayload393scope.md)   | :heavy_check_mark:                                                         | N/A                                                                        |