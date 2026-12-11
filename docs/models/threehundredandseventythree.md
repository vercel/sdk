# ThreeHundredAndSeventyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSeventyThree } from "@vercel/sdk/models/threehundredandsixtyeight.js";

let value: ThreeHundredAndSeventyThree = {
  perimeter: {
    id: "<id>",
    name: "<value>",
    version: 3886.81,
  },
  sourceVersion: 7963.8,
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `perimeter`                                                                | [models.UserEventPayloadPerimeter](../models/usereventpayloadperimeter.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `sourceVersion`                                                            | *number*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |