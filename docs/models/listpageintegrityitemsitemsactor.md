# ListPageIntegrityItemsItemsActor

## Example Usage

```typescript
import { ListPageIntegrityItemsItemsActor } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ListPageIntegrityItemsItemsActor = {
  id: "<id>",
  type: "integration",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                         | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | The ID of the actor.                                                                                                         |
| `name`                                                                                                                       | *string*                                                                                                                     | :heavy_minus_sign:                                                                                                           | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config.  |
| `type`                                                                                                                       | [models.ListPageIntegrityItemsItemsSecurityResponse200Type](../models/listpageintegrityitemsitemssecurityresponse200type.md) | :heavy_check_mark:                                                                                                           | The type of the actor.                                                                                                       |