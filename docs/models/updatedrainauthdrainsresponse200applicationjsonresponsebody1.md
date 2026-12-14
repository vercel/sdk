# UpdateDrainAuthDrainsResponse200ApplicationJSONResponseBody1

## Example Usage

```typescript
import { UpdateDrainAuthDrainsResponse200ApplicationJSONResponseBody1 } from "@vercel/sdk/models/updatedrainop.js";

let value: UpdateDrainAuthDrainsResponse200ApplicationJSONResponseBody1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                                                                                    | Type                                                                                                                                                     | Required                                                                                                                                                 | Description                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `audience`                                                                                                                                               | *string*                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                       | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                                                                                           |
| `mode`                                                                                                                                                   | *"jwt_bearer"*                                                                                                                                           | :heavy_check_mark:                                                                                                                                       | N/A                                                                                                                                                      |
| `type`                                                                                                                                                   | [models.UpdateDrainAuthDrainsResponse200ApplicationJSONResponseBody2Type](../models/updatedrainauthdrainsresponse200applicationjsonresponsebody2type.md) | :heavy_check_mark:                                                                                                                                       | N/A                                                                                                                                                      |