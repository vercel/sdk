# UpdateDrainAuthDrainsResponse200ApplicationJson1

## Example Usage

```typescript
import { UpdateDrainAuthDrainsResponse200ApplicationJson1 } from "@vercel/sdk/models/updatedrainop.js";

let value: UpdateDrainAuthDrainsResponse200ApplicationJson1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `audience`                                                                                                                     | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                                                                 |
| `mode`                                                                                                                         | *"jwt_bearer"*                                                                                                                 | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `type`                                                                                                                         | [models.UpdateDrainAuthDrainsResponse200ApplicationJSONType](../models/updatedrainauthdrainsresponse200applicationjsontype.md) | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |