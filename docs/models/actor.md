# Actor

## Example Usage

```typescript
import { Actor } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: Actor = {
  id: "<id>",
  type: "integration",
};
```

## Fields

| Field                                                                                                                                                                      | Type                                                                                                                                                                       | Required                                                                                                                                                                   | Description                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                                                       | *string*                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                         | The ID of the actor.                                                                                                                                                       |
| `name`                                                                                                                                                                     | *string*                                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                                         | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config.                                                |
| `type`                                                                                                                                                                     | [models.ListPageIntegrityItems1SecurityResponse200ApplicationJSONResponseBodyType](../models/listpageintegrityitems1securityresponse200applicationjsonresponsebodytype.md) | :heavy_check_mark:                                                                                                                                                         | The type of the actor.                                                                                                                                                     |