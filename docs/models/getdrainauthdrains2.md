# GetDrainAuthDrains2

## Example Usage

```typescript
import { GetDrainAuthDrains2 } from "@vercel/sdk/models/getdrainop.js";

let value: GetDrainAuthDrains2 = {
  mode: "token_exchange",
  tokenUrl: "https://second-noon.com/",
  type: "oidc",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `audience`                                                                           | *string*                                                                             | :heavy_minus_sign:                                                                   | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.                       |
| `authorizationDetails`                                                               | *string*                                                                             | :heavy_minus_sign:                                                                   | RFC 9396 authorization details, as a JSON object or array string.                    |
| `clientId`                                                                           | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `mode`                                                                               | *"token_exchange"*                                                                   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `resource`                                                                           | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `scope`                                                                              | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `tokenUrl`                                                                           | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `type`                                                                               | [models.GetDrainAuthDrainsResponseType](../models/getdrainauthdrainsresponsetype.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |