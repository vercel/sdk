# ThreeHundredAndEightyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEightyTwo } from "@vercel/sdk/models/usereventpayload380configuration.js";

let value: ThreeHundredAndEightyTwo = {
  perimeter: {
    id: "<id>",
    name: "<value>",
    version: 1264.98,
  },
  sourceVersion: 2438.9,
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `perimeter`                                                                | [models.UserEventPayloadPerimeter](../models/usereventpayloadperimeter.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `sourceVersion`                                                            | *number*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |