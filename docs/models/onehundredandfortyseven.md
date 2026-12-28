# OneHundredAndFortySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndFortySeven } from "@vercel/sdk/models/usereventpayloadkind.js";

let value: OneHundredAndFortySeven = {
  nextArchitecture: "x86_64",
  previousArchitecture: "x86_64",
  projectId: "<id>",
  projectName: "<value>",
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `nextArchitecture`                                               | [models.NextArchitecture](../models/nextarchitecture.md)         | :heavy_check_mark:                                               | N/A                                                              |
| `previousArchitecture`                                           | [models.PreviousArchitecture](../models/previousarchitecture.md) | :heavy_check_mark:                                               | N/A                                                              |
| `projectId`                                                      | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |
| `projectName`                                                    | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              |