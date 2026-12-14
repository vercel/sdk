# CreateDrainAuthDrainsResponse2001

## Example Usage

```typescript
import { CreateDrainAuthDrainsResponse2001 } from "@vercel/sdk/models/createdrainop.js";

let value: CreateDrainAuthDrainsResponse2001 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `audience`                                                                                       | *string*                                                                                         | :heavy_minus_sign:                                                                               | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                                   |
| `mode`                                                                                           | *"jwt_bearer"*                                                                                   | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `type`                                                                                           | [models.CreateDrainAuthDrainsResponse200Type](../models/createdrainauthdrainsresponse200type.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |