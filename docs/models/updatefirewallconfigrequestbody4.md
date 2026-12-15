# UpdateFirewallConfigRequestBody4

Reorder a ruleset

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody4 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody4 = {
  action: "rulesets.priority",
  id: "<id>",
  value: 4033.72,
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `action`              | *"rulesets.priority"* | :heavy_check_mark:    | N/A                   |
| `id`                  | *string*              | :heavy_check_mark:    | N/A                   |
| `value`               | *number*              | :heavy_check_mark:    | N/A                   |