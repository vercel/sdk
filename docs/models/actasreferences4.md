# ActAsReferences4

## Example Usage

```typescript
import { ActAsReferences4 } from "@vercel/sdk/models/usereventactasreferenceskind.js";

let value: ActAsReferences4 = {
  issuer: "vercel",
  kind: "username",
  value: "<value>",
  githubUserId: "<id>",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `issuer`                                                                                           | [models.UserEventActAsReferencesPayloadIssuer](../models/usereventactasreferencespayloadissuer.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `kind`                                                                                             | [models.UserEventActAsReferencesPayloadKind](../models/usereventactasreferencespayloadkind.md)     | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `value`                                                                                            | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `githubUserId`                                                                                     | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |