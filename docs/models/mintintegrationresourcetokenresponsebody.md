# MintIntegrationResourceTokenResponseBody

The resource token.

## Example Usage

```typescript
import { MintIntegrationResourceTokenResponseBody } from "@vercel/sdk/models/mintintegrationresourcetokenop.js";

let value: MintIntegrationResourceTokenResponseBody = {
  expiresAt: 521.17,
  expiresIn: 6965.46,
  token: "<value>",
  tokenType: "bearer",
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `expiresAt`                                                   | *number*                                                      | :heavy_check_mark:                                            | When the token expires, in milliseconds since the Unix epoch. |
| `expiresIn`                                                   | *number*                                                      | :heavy_check_mark:                                            | Seconds until the token expires.                              |
| `token`                                                       | *string*                                                      | :heavy_check_mark:                                            | The signed JWT to send to the resource's provider.            |
| `tokenType`                                                   | [models.TokenType](../models/tokentype.md)                    | :heavy_check_mark:                                            | N/A                                                           |