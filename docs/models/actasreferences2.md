# ActAsReferences2

## Example Usage

```typescript
import { ActAsReferences2 } from "@vercel/sdk/models/userevent.js";

let value: ActAsReferences2 = {
  issuer: "github",
  kind: "username",
  value: "<value>",
  githubUserId: "<id>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `issuer`                                                                         | [models.ActAsReferencesIssuer](../models/actasreferencesissuer.md)               | :heavy_check_mark:                                                               | N/A                                                                              |
| `kind`                                                                           | [models.UserEventActAsReferencesKind](../models/usereventactasreferenceskind.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `value`                                                                          | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `githubUserId`                                                                   | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |