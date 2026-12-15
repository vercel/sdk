# PutPageIntegrityConfigCreator

## Example Usage

```typescript
import { PutPageIntegrityConfigCreator } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigCreator = {
  id: "<id>",
  type: "user",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.PutPageIntegrityConfigSecurityType](../models/putpageintegrityconfigsecuritytype.md)                                | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |