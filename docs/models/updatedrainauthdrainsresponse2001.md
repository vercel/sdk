# UpdateDrainAuthDrainsResponse2001

## Example Usage

```typescript
import { UpdateDrainAuthDrainsResponse2001 } from "@vercel/sdk/models/updatedrainop.js";

let value: UpdateDrainAuthDrainsResponse2001 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `audience`                                                                                 | *string*                                                                                   | :heavy_minus_sign:                                                                         | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                             |
| `mode`                                                                                     | *"jwt_bearer"*                                                                             | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `type`                                                                                     | [models.UpdateDrainAuthDrainsResponseType](../models/updatedrainauthdrainsresponsetype.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |