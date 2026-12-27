# NinetyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { NinetyNine } from "@vercel/sdk/models/usereventjobpayload6210gitcomments.js";

let value: NinetyNine = {
  envId: "<id>",
  envKey: "<value>",
  organizationId: "<id>",
  provider: "<value>",
  repository: "<value>",
  target: [],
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
| `target`                                                                   | [models.UserEventPayload99Target](../models/usereventpayload99target.md)[] | :heavy_check_mark:                                                         | N/A                                                                        |