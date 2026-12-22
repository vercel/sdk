# ThreeHundredAndEleven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEleven } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: ThreeHundredAndEleven = {
  accessPolicy: {
    id: "<id>",
    name: "<value>",
  },
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `accessPolicy`                                               | [models.AccessPolicy](../models/accesspolicy.md)             | :heavy_check_mark:                                           | N/A                                                          |
| `parentAccessPolicy`                                         | [models.ParentAccessPolicy](../models/parentaccesspolicy.md) | :heavy_minus_sign:                                           | N/A                                                          |