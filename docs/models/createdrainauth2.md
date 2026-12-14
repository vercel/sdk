# CreateDrainAuth2

## Example Usage

```typescript
import { CreateDrainAuth2 } from "@vercel/sdk/models/createdrainop.js";

let value: CreateDrainAuth2 = {
  type: "<value>",
  mode: "<value>",
  tokenUrl: "https://posh-cheetah.net",
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `type`                 | *string*               | :heavy_check_mark:     | N/A                    |
| `mode`                 | *string*               | :heavy_check_mark:     | N/A                    |
| `tokenUrl`             | *string*               | :heavy_check_mark:     | N/A                    |
| `audience`             | *string*               | :heavy_minus_sign:     | N/A                    |
| `clientId`             | *string*               | :heavy_minus_sign:     | N/A                    |
| `scope`                | *string*               | :heavy_minus_sign:     | N/A                    |
| `resource`             | *string*               | :heavy_minus_sign:     | N/A                    |
| `authorizationDetails` | *string*               | :heavy_minus_sign:     | N/A                    |