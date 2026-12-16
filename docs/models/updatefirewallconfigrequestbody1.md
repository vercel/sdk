# UpdateFirewallConfigRequestBody1

Set the action for a consumed ruleset (project scope)

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody1 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody1 = {
  action: "rulesetAction.update",
  id: "<id>",
  value: {
    action: "log",
  },
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `action`                                                 | *"rulesetAction.update"*                                 | :heavy_check_mark:                                       | N/A                                                      |
| `id`                                                     | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `value`                                                  | [models.RequestBodyValue](../models/requestbodyvalue.md) | :heavy_check_mark:                                       | N/A                                                      |