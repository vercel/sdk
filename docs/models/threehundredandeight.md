# ThreeHundredAndEight

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEight } from "@vercel/sdk/models/enabled.js";

let value: ThreeHundredAndEight = {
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