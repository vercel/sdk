# UpdateTeamFirewallConfigRules1

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRules1 } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRules1 = {
  action: {},
  active: false,
  conditionGroup: [
    {
      conditions: [],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: true,
  validationErrors: "<value>",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                         | [models.UpdateTeamFirewallConfigRulesAction](../models/updateteamfirewallconfigrulesaction.md)                   | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `active`                                                                                                         | *boolean*                                                                                                        | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `conditionGroup`                                                                                                 | [models.UpdateTeamFirewallConfigRulesConditionGroup](../models/updateteamfirewallconfigrulesconditiongroup.md)[] | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `description`                                                                                                    | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `id`                                                                                                             | *string*                                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `name`                                                                                                           | *string*                                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `valid`                                                                                                          | *true*                                                                                                           | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `validationErrors`                                                                                               | *any*                                                                                                            | :heavy_check_mark:                                                                                               | N/A                                                                                                              |