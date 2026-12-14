# GetDrainAuthDrains1

## Example Usage

```typescript
import { GetDrainAuthDrains1 } from "@vercel/sdk/models/getdrainop.js";

let value: GetDrainAuthDrains1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `audience`                                                           | *string*                                                             | :heavy_minus_sign:                                                   | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.       |
| `mode`                                                               | *"jwt_bearer"*                                                       | :heavy_check_mark:                                                   | N/A                                                                  |
| `type`                                                               | [models.GetDrainAuthDrainsType](../models/getdrainauthdrainstype.md) | :heavy_check_mark:                                                   | N/A                                                                  |