# TwoHundredAndNinetyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinetyTwo } from "@vercel/sdk/models/twohundredandfortyeight.js";

let value: TwoHundredAndNinetyTwo = {
  attempt: 3709.71,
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
| `mode`                                                                 | [models.UserEventPayload292Mode](../models/usereventpayload292mode.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `repository`                                                           | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |