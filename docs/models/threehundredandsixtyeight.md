# ThreeHundredAndSixtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtyEight } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndSixtyEight = {
  configChangeCount: 8744.54,
  configChanges: [],
  configVersion: 5789.61,
  projectId: "<id>",
  restore: false,
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `configChangeCount`                                                                  | *number*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `configChanges`                                                                      | [models.UserEventPayloadConfigChanges](../models/usereventpayloadconfigchanges.md)[] | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `configVersion`                                                                      | *number*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `projectId`                                                                          | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `projectName`                                                                        | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `restore`                                                                            | *boolean*                                                                            | :heavy_check_mark:                                                                   | N/A                                                                                  |