# ThreeHundredAndSixtySix

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndSixtySix } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: ThreeHundredAndSixtySix = {
  configChangeCount: 2185.81,
  configChanges: [
    {},
  ],
  configVersion: 1155.96,
  projectId: "<id>",
  restore: true,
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