# ResponseBodyModifier

## Example Usage

```typescript
import { ResponseBodyModifier } from "@vercel/sdk/models/approvepageintegrityitemop.js";

let value: ResponseBodyModifier = {
  id: "<id>",
  type: "integration",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.ApprovePageIntegrityItemResponseBodySecurityType](../models/approvepageintegrityitemresponsebodysecuritytype.md)    | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |