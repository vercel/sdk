# RequestBody25

Remove a Bot ID route

## Example Usage

```typescript
import { RequestBody25 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody25 = {
  action: "botIdRoutes.remove",
  id: "<id>",
};
```

## Fields

| Field                  | Type                   | Required               | Description            |
| ---------------------- | ---------------------- | ---------------------- | ---------------------- |
| `action`               | *"botIdRoutes.remove"* | :heavy_check_mark:     | N/A                    |
| `id`                   | *string*               | :heavy_check_mark:     | N/A                    |
| `value`                | *string*               | :heavy_minus_sign:     | N/A                    |