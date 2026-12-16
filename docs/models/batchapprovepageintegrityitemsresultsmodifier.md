# BatchApprovePageIntegrityItemsResultsModifier

Who made the decision.

## Example Usage

```typescript
import { BatchApprovePageIntegrityItemsResultsModifier } from "@vercel/sdk/models/batchapprovepageintegrityitemsop.js";

let value: BatchApprovePageIntegrityItemsResultsModifier = {
  id: "<id>",
  type: "project",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.BatchApprovePageIntegrityItemsResultsType](../models/batchapprovepageintegrityitemsresultstype.md)                  | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |