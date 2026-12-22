# ActAsReferences3

## Example Usage

```typescript
import { ActAsReferences3 } from "@vercel/sdk/models/userevent.js";

let value: ActAsReferences3 = {
  issuer: "vercel",
  kind: "id",
  value: "<value>",
  githubUserId: "<id>",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `issuer`                                                                                       | [models.UserEventActAsReferencesIssuer](../models/usereventactasreferencesissuer.md)           | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `kind`                                                                                         | [models.UserEventActAsReferencesPayloadKind](../models/usereventactasreferencespayloadkind.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `value`                                                                                        | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `githubUserId`                                                                                 | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |