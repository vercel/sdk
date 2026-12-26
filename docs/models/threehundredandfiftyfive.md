# ThreeHundredAndFiftyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftyFive } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndFiftyFive = {
  databaseId: "<id>",
  environment: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  region: "<value>",
  next: {
    connections: 9568.35,
  },
  previous: {
    connections: 7619.95,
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
| `next`                                                                         | [models.UserEventPayload355Next](../models/usereventpayload355next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload355Previous](../models/usereventpayload355previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |