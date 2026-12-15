# ItemsActor

## Example Usage

```typescript
import { ItemsActor } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsActor = {
  id: "<id>",
  type: "integration",
};
```

## Fields

| Field                                                                                                                                                      | Type                                                                                                                                                       | Required                                                                                                                                                   | Description                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                                       | *string*                                                                                                                                                   | :heavy_check_mark:                                                                                                                                         | The ID of the actor.                                                                                                                                       |
| `name`                                                                                                                                                     | *string*                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                         | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config.                                |
| `type`                                                                                                                                                     | [models.ListPageIntegrityItemsItemsSecurityResponse200ApplicationJSONType](../models/listpageintegrityitemsitemssecurityresponse200applicationjsontype.md) | :heavy_check_mark:                                                                                                                                         | The type of the actor.                                                                                                                                     |