# UpdateFirewallConfigRequestBody9

Remove the action for a consumed ruleset (project scope)

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody9 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody9 = {
  action: "rulesetAction.remove",
  id: "<id>",
};
```

## Fields

| Field                    | Type                     | Required                 | Description              |
| ------------------------ | ------------------------ | ------------------------ | ------------------------ |
| `action`                 | *"rulesetAction.remove"* | :heavy_check_mark:       | N/A                      |
| `id`                     | *string*                 | :heavy_check_mark:       | N/A                      |
| `value`                  | *string*                 | :heavy_minus_sign:       | N/A                      |