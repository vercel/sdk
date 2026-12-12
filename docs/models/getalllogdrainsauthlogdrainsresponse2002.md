# GetAllLogDrainsAuthLogDrainsResponse2002

## Example Usage

```typescript
import { GetAllLogDrainsAuthLogDrainsResponse2002 } from "@vercel/sdk/models/getalllogdrainsop.js";

let value: GetAllLogDrainsAuthLogDrainsResponse2002 = {
  mode: "token_exchange",
  tokenUrl: "https://biodegradable-bowler.biz/",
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
| `type`                                                                 | [models.GetAllLogDrainsAuthType](../models/getalllogdrainsauthtype.md) | :heavy_check_mark:                                                     | N/A                                                                    |