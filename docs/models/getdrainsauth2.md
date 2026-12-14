# GetDrainsAuth2

## Example Usage

```typescript
import { GetDrainsAuth2 } from "@vercel/sdk/models/getdrainsop.js";

let value: GetDrainsAuth2 = {
  mode: "token_exchange",
  tokenUrl: "https://worthy-pinstripe.org",
  type: "oidc",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `audience`                                                             | *string*                                                               | :heavy_minus_sign:                                                     | Defaults to `https://vercel.com/<ownerSlug>` at delivery time.         |
| `authorizationDetails`                                                 | *string*                                                               | :heavy_minus_sign:                                                     | RFC 9396 authorization details, as a JSON object or array string.      |
| `clientId`                                                             | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `mode`                                                                 | *"token_exchange"*                                                     | :heavy_check_mark:                                                     | N/A                                                                    |
| `resource`                                                             | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `scope`                                                                | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `tokenUrl`                                                             | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `type`                                                                 | [models.GetDrainsAuthDrainsType](../models/getdrainsauthdrainstype.md) | :heavy_check_mark:                                                     | N/A                                                                    |