# ThreeHundredAndSeventyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSeventyFour } from "@vercel/sdk/models/threehundredandseventyone.js";

let value: ThreeHundredAndSeventyFour = {
  perimeter: {
    id: "<id>",
    name: "<value>",
    version: 9936.29,
  },
  sourceVersion: 4319.44,
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `perimeter`                                                                | [models.UserEventPayloadPerimeter](../models/usereventpayloadperimeter.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `sourceVersion`                                                            | *number*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |