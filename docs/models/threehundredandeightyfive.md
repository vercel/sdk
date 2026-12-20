# ThreeHundredAndEightyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEightyFive } from "@vercel/sdk/models/threehundredandnineteen.js";

let value: ThreeHundredAndEightyFive = {
  perimeter: {
    id: "<id>",
    name: "<value>",
    version: 9916.46,
  },
  sourceVersion: 8037.21,
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `perimeter`                                                                | [models.UserEventPayloadPerimeter](../models/usereventpayloadperimeter.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `sourceVersion`                                                            | *number*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |