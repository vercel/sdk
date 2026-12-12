# GetDrainsAuthDrains1

## Example Usage

```typescript
import { GetDrainsAuthDrains1 } from "@vercel/sdk/models/getdrainsop.js";

let value: GetDrainsAuthDrains1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `audience`                                                                             | *string*                                                                               | :heavy_minus_sign:                                                                     | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                         |
| `mode`                                                                                 | *"jwt_bearer"*                                                                         | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `type`                                                                                 | [models.GetDrainsAuthDrainsResponseType](../models/getdrainsauthdrainsresponsetype.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |