# UpdateTeamFirewallConfigRequestBody2

Update a ruleset

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody2 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody2 = {
  action: "rulesets.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [],
  },
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                 | *"rulesets.update"*                                                                                                      | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `id`                                                                                                                     | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `value`                                                                                                                  | [models.UpdateTeamFirewallConfigRequestBodySecurityValue](../models/updateteamfirewallconfigrequestbodysecurityvalue.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |