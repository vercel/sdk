# FiveHundredAndFifty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFifty } from "@vercel/sdk/models/fourhundredandeightyfive.js";

let value: FiveHundredAndFifty = {
  processes: "stop",
  projectId: "<id>",
  sandboxName: "<value>",
};
```

## Fields

| Field                                      | Type                                       | Required                                   | Description                                |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------ | ------------------------------------------ |
| `processes`                                | [models.Processes](../models/processes.md) | :heavy_check_mark:                         | N/A                                        |
| `projectId`                                | *string*                                   | :heavy_check_mark:                         | N/A                                        |
| `sandboxName`                              | *string*                                   | :heavy_check_mark:                         | N/A                                        |