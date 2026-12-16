# BatchRejectPageIntegrityItemsResultsSecurityResponseModifier

Who made the decision.

## Example Usage

```typescript
import { BatchRejectPageIntegrityItemsResultsSecurityResponseModifier } from "@vercel/sdk/models/batchrejectpageintegrityitemsop.js";

let value: BatchRejectPageIntegrityItemsResultsSecurityResponseModifier = {
  id: "<id>",
  type: "system",
};
```

## Fields

| Field                                                                                                                                    | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                     | *string*                                                                                                                                 | :heavy_check_mark:                                                                                                                       | The ID of the actor.                                                                                                                     |
| `name`                                                                                                                                   | *string*                                                                                                                                 | :heavy_minus_sign:                                                                                                                       | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config.              |
| `type`                                                                                                                                   | [models.BatchRejectPageIntegrityItemsResultsSecurityResponseType](../models/batchrejectpageintegrityitemsresultssecurityresponsetype.md) | :heavy_check_mark:                                                                                                                       | The type of the actor.                                                                                                                   |