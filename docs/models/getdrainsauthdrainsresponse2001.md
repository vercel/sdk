# GetDrainsAuthDrainsResponse2001

## Example Usage

```typescript
import { GetDrainsAuthDrainsResponse2001 } from "@vercel/sdk/models/getdrainsop.js";

let value: GetDrainsAuthDrainsResponse2001 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                                                                                          | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `audience`                                                                                                                                                     | *string*                                                                                                                                                       | :heavy_minus_sign:                                                                                                                                             | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                                                                                                 |
| `mode`                                                                                                                                                         | *"jwt_bearer"*                                                                                                                                                 | :heavy_check_mark:                                                                                                                                             | N/A                                                                                                                                                            |
| `type`                                                                                                                                                         | [models.GetDrainsAuthDrainsResponse200ApplicationJSONResponseBodyDrainsType](../models/getdrainsauthdrainsresponse200applicationjsonresponsebodydrainstype.md) | :heavy_check_mark:                                                                                                                                             | N/A                                                                                                                                                            |