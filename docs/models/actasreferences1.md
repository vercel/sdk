# ActAsReferences1

## Example Usage

```typescript
import { ActAsReferences1 } from "@vercel/sdk/models/userevent.js";

let value: ActAsReferences1 = {
  issuer: "github",
  kind: "id",
  value: "<value>",
  githubUserId: "<id>",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `issuer`                                                                                         | [models.Issuer](../models/issuer.md)                                                             | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `kind`                                                                                           | [models.UserEventActAsReferencesPayload2Kind](../models/usereventactasreferencespayload2kind.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `value`                                                                                          | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `githubUserId`                                                                                   | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |