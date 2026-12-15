# ModifyTeamFirewallConfigDraftRulesets1

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRulesets1 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRulesets1 = {
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `active`                                                                                                                         | *boolean*                                                                                                                        | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `conditionGroup`                                                                                                                 | [models.ModifyTeamFirewallConfigDraftRulesetsConditionGroup](../models/modifyteamfirewallconfigdraftrulesetsconditiongroup.md)[] | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `description`                                                                                                                    | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |
| `id`                                                                                                                             | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `name`                                                                                                                           | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `action`                                                                                                                         | [models.ModifyTeamFirewallConfigDraftRulesetsAction](../models/modifyteamfirewallconfigdraftrulesetsaction.md)                   | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |