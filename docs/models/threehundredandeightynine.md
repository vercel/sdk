# ThreeHundredAndEightyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEightyNine } from "@vercel/sdk/models/threehundredandeightynine.js";

let value: ThreeHundredAndEightyNine = {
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
| `action`                                                                   | [models.UserEventPayload389Action](../models/usereventpayload389action.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `awsState`                                                                 | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `previousStatus`                                                           | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `status`                                                                   | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `endpoint`                                                                 | [models.UserEventPayloadEndpoint](../models/usereventpayloadendpoint.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `projectId`                                                                | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `scope`                                                                    | [models.UserEventPayload389Scope](../models/usereventpayload389scope.md)   | :heavy_check_mark:                                                         | N/A                                                                        |