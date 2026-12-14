# GetAllLogDrainsAuthLogDrainsResponse1

## Example Usage

```typescript
import { GetAllLogDrainsAuthLogDrainsResponse1 } from "@vercel/sdk/models/getalllogdrainsop.js";

let value: GetAllLogDrainsAuthLogDrainsResponse1 = {
  mode: "jwt_bearer",
  type: "oidc",
};
```

## Fields

| Field                                                                                                                                                                | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `audience`                                                                                                                                                           | *string*                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                   | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                                                                                                       |
| `mode`                                                                                                                                                               | *"jwt_bearer"*                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `type`                                                                                                                                                               | [models.GetAllLogDrainsAuthLogDrainsResponse200ApplicationJSONResponseBodyType](../models/getalllogdrainsauthlogdrainsresponse200applicationjsonresponsebodytype.md) | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |