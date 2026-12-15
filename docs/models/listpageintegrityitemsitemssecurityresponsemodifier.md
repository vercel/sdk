# ListPageIntegrityItemsItemsSecurityResponseModifier

Who last approved or rejected the item, when recorded.

## Example Usage

```typescript
import { ListPageIntegrityItemsItemsSecurityResponseModifier } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItemsItemsSecurityResponseModifier = {
  id: "<id>",
  type: "user",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.ListPageIntegrityItemsItemsSecurityType](../models/listpageintegrityitemsitemssecuritytype.md)                      | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |