# ModifyTeamFirewallConfigDraftRules2

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRules2 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRules2 = {
  action: {},
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | [models.ModifyTeamFirewallConfigDraftRulesSecurityAction](../models/modifyteamfirewallconfigdraftrulessecurityaction.md)                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `active`                                                                                                                                   | *boolean*                                                                                                                                  | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `conditionGroup`                                                                                                                           | [models.ModifyTeamFirewallConfigDraftRulesSecurityConditionGroup](../models/modifyteamfirewallconfigdraftrulessecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `description`                                                                                                                              | *string*                                                                                                                                   | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `name`                                                                                                                                     | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `valid`                                                                                                                                    | *false*                                                                                                                                    | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `validationErrors`                                                                                                                         | *string*[]                                                                                                                                 | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |