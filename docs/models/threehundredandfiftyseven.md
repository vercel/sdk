# ThreeHundredAndFiftySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftySeven } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndFiftySeven = {
  databaseId: "<id>",
  environment: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  region: "<value>",
  next: {
    connections: 5324.3,
  },
  previous: {
    connections: 8963.65,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `branch`                                                                       | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |
| `databaseId`                                                                   | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `environment`                                                                  | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `projectId`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `projectName`                                                                  | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `region`                                                                       | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `next`                                                                         | [models.UserEventPayload357Next](../models/usereventpayload357next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload357Previous](../models/usereventpayload357previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |