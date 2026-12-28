# TwoHundredAndNinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinetyFive } from "@vercel/sdk/models/twohundredandfiftyeight.js";

let value: TwoHundredAndNinetyFive = {
  attempt: 9780.4,
  invocationId: "<id>",
  mode: "stop",
  organizationId: "<id>",
  repository: "<value>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `attempt`                                                              | *number*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `invocationId`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `mode`                                                                 | [models.UserEventPayload295Mode](../models/usereventpayload295mode.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `repository`                                                           | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |