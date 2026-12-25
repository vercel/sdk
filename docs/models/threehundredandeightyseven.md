# ThreeHundredAndEightySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndEightySeven } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndEightySeven = {
  perimeter: {
    id: "<id>",
    name: "<value>",
    version: 1452.37,
  },
  sourceVersion: 9224.93,
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `perimeter`                                                                | [models.UserEventPayloadPerimeter](../models/usereventpayloadperimeter.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `sourceVersion`                                                            | *number*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |