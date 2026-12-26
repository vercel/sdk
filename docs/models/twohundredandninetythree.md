# TwoHundredAndNinetyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinetyThree } from "@vercel/sdk/models/twohundredandfiftysix.js";

let value: TwoHundredAndNinetyThree = {
  attempt: 6906.54,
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
| `mode`                                                                 | [models.UserEventPayload293Mode](../models/usereventpayload293mode.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `repository`                                                           | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |