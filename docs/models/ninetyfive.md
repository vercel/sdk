# NinetyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { NinetyFive } from "@vercel/sdk/models/usereventjobpayload60provider.js";

let value: NinetyFive = {
  envId: "<id>",
  envKey: "<value>",
  organizationId: "<id>",
  provider: "<value>",
  repository: "<value>",
  target: [
    "preview",
  ],
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `envId`                                                                    | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `envKey`                                                                   | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `organizationId`                                                           | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `provider`                                                                 | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `repository`                                                               | *string*                                                                   | :heavy_check_mark:                                                         | N/A                                                                        |
| `target`                                                                   | [models.UserEventPayload95Target](../models/usereventpayload95target.md)[] | :heavy_check_mark:                                                         | N/A                                                                        |