# UpdateFirewallConfigRequestBody7

Reorder a custom rule

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody7 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody7 = {
  action: "rules.priority",
  id: "<id>",
  value: 822.73,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `action`           | *"rules.priority"* | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `value`            | *number*           | :heavy_check_mark: | N/A                |