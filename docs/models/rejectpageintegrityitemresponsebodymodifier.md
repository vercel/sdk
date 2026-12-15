# RejectPageIntegrityItemResponseBodyModifier

## Example Usage

```typescript
import { RejectPageIntegrityItemResponseBodyModifier } from "@vercel/sdk/models/rejectpageintegrityitemop.js";

let value: RejectPageIntegrityItemResponseBodyModifier = {
  id: "<id>",
  type: "integration",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.RejectPageIntegrityItemResponseBodyType](../models/rejectpageintegrityitemresponsebodytype.md)                      | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |