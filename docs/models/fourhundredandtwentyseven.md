# FourHundredAndTwentySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwentySeven } from "@vercel/sdk/models/fourhundredandeight.js";

let value: FourHundredAndTwentySeven = {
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