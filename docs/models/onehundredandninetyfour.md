# OneHundredAndNinetyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndNinetyFour } from "@vercel/sdk/models/oldpasswordprotection1.js";

let value: OneHundredAndNinetyFour = {
  next: [],
  previous: [
    {
      envId: "production",
      perimeterId: "<id>",
    },
  ],
  projectId: "<id>",
  projectName: "<value>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `next`                                                                           | [models.UserEventPayload194Next](../models/usereventpayload194next.md)[]         | :heavy_check_mark:                                                               | N/A                                                                              |
| `previous`                                                                       | [models.UserEventPayload194Previous](../models/usereventpayload194previous.md)[] | :heavy_check_mark:                                                               | N/A                                                                              |
| `projectId`                                                                      | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `projectName`                                                                    | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |