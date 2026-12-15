# UpdateFirewallConfigRequestBody8

Set the action for a consumed ruleset (project scope)

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody8 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody8 = {
  action: "rulesetAction.update",
  id: "<id>",
  value: {
    action: "log",
  },
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                         | *"rulesetAction.update"*                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `id`                                                                                                                             | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `value`                                                                                                                          | [models.UpdateFirewallConfigRequestBodySecurityRequest8Value](../models/updatefirewallconfigrequestbodysecurityrequest8value.md) | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |