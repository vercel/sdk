# UpdateFirewallConfigRequestBody7

Remove a named condition

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody7 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody7 = {
  action: "conditions.remove",
  id: "<id>",
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `action`              | *"conditions.remove"* | :heavy_check_mark:    | N/A                   |
| `id`                  | *string*              | :heavy_check_mark:    | N/A                   |
| `value`               | *string*              | :heavy_minus_sign:    | N/A                   |