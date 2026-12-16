# RejectPageIntegrityItemResponseBodySecurityResponseModifier

## Example Usage

```typescript
import { RejectPageIntegrityItemResponseBodySecurityResponseModifier } from "@vercel/sdk/models/rejectpageintegrityitemop.js";

let value: RejectPageIntegrityItemResponseBodySecurityResponseModifier = {
  id: "<id>",
  type: "project",
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                   | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | The ID of the actor.                                                                                                                   |
| `name`                                                                                                                                 | *string*                                                                                                                               | :heavy_minus_sign:                                                                                                                     | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config.            |
| `type`                                                                                                                                 | [models.RejectPageIntegrityItemResponseBodySecurityResponseType](../models/rejectpageintegrityitemresponsebodysecurityresponsetype.md) | :heavy_check_mark:                                                                                                                     | The type of the actor.                                                                                                                 |