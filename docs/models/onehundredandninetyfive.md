# OneHundredAndNinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNinetyFive } from "@vercel/sdk/models/oldpasswordprotection2.js";

let value: OneHundredAndNinetyFive = {
  next: [
    {
      envId: "production",
      perimeterId: "<id>",
    },
  ],
  previous: [],
  projectId: "<id>",
  projectName: "<value>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `next`                                                                           | [models.UserEventPayload195Next](../models/usereventpayload195next.md)[]         | :heavy_check_mark:                                                               | N/A                                                                              |
| `previous`                                                                       | [models.UserEventPayload195Previous](../models/usereventpayload195previous.md)[] | :heavy_check_mark:                                                               | N/A                                                                              |
| `projectId`                                                                      | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `projectName`                                                                    | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |