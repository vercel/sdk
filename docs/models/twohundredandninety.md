# TwoHundredAndNinety

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinety } from "@vercel/sdk/models/payloadenvironment.js";

let value: TwoHundredAndNinety = {
  attempt: 2000.02,
  invocationId: "<id>",
  mode: "cancel",
  organizationId: "<id>",
  repository: "<value>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `attempt`                                                              | *number*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `invocationId`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `mode`                                                                 | [models.UserEventPayload290Mode](../models/usereventpayload290mode.md) | :heavy_check_mark:                                                     | N/A                                                                    |
| `organizationId`                                                       | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `repository`                                                           | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |