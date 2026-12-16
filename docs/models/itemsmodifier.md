# ItemsModifier

Who last approved or rejected the item, when recorded.

## Example Usage

```typescript
import { ItemsModifier } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsModifier = {
  id: "<id>",
  type: "project",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.ItemsType](../models/itemstype.md)                                                                                  | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |