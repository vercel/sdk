# UpdateFirewallConfigRequestBody6

Remove a custom rule

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody6 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody6 = {
  action: "rules.remove",
  id: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `action`           | *"rules.remove"*   | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `value`            | *null*             | :heavy_minus_sign: | N/A                |