# TwoHundredAndNinetyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinetyFour } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: TwoHundredAndNinetyFour = {
  attempt: 3455.89,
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
| `mode`                                                                 | [models.UserEventPayload294Mode](../models/usereventpayload294mode.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `repository`                                                           | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |