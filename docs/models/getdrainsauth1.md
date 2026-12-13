# GetDrainsAuth1

## Example Usage

```typescript
import { GetDrainsAuth1 } from "@vercel/sdk/models/getdrainsop.js";

let value: GetDrainsAuth1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `audience`                                                     | *string*                                                       | :heavy_minus_sign:                                             | Defaults to `https://vercel.com/<ownerSlug>` at delivery time. |
| `mode`                                                         | *"jwt_bearer"*                                                 | :heavy_check_mark:                                             | N/A                                                            |
| `type`                                                         | [models.GetDrainsAuthType](../models/getdrainsauthtype.md)     | :heavy_check_mark:                                             | N/A                                                            |