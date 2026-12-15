# UpdateTeamFirewallConfigRules2

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRules2 } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRules2 = {
  action: {},
  active: true,
  conditionGroup: [
    {
      conditions: [],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [],
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                         | [models.UpdateTeamFirewallConfigRulesSecurityAction](../models/updateteamfirewallconfigrulessecurityaction.md)                   | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `active`                                                                                                                         | *boolean*                                                                                                                        | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `conditionGroup`                                                                                                                 | [models.UpdateTeamFirewallConfigRulesSecurityConditionGroup](../models/updateteamfirewallconfigrulessecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `description`                                                                                                                    | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |
| `id`                                                                                                                             | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `name`                                                                                                                           | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `valid`                                                                                                                          | *false*                                                                                                                          | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `validationErrors`                                                                                                               | *string*[]                                                                                                                       | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |