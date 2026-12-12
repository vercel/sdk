# GetDrainAuth1

## Example Usage

```typescript
import { GetDrainAuth1 } from "@vercel/sdk/models/getdrainop.js";

let value: GetDrainAuth1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `audience`                                                     | *string*                                                       | :heavy_minus_sign:                                             | Defaults to `https://vercel.com/<ownerSlug>` at delivery time. |
| `mode`                                                         | *"jwt_bearer"*                                                 | :heavy_check_mark:                                             | N/A                                                            |
| `type`                                                         | [models.AuthType](../models/authtype.md)                       | :heavy_check_mark:                                             | N/A                                                            |