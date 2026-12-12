# CreateDrainAuthDrainsResponse200ApplicationJson1

## Example Usage

```typescript
import { CreateDrainAuthDrainsResponse200ApplicationJson1 } from "@vercel/sdk/models/createdrainop.js";

let value: CreateDrainAuthDrainsResponse200ApplicationJson1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                                                                                  | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `audience`                                                                                                                                             | *string*                                                                                                                                               | :heavy_minus_sign:                                                                                                                                     | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                                                                                         |
| `mode`                                                                                                                                                 | *"jwt_bearer"*                                                                                                                                         | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |
| `type`                                                                                                                                                 | [models.CreateDrainAuthDrainsResponse200ApplicationJSONResponseBodyType](../models/createdrainauthdrainsresponse200applicationjsonresponsebodytype.md) | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |