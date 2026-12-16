# ModifyTeamFirewallConfigDraftRules1

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRules1 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRules1 = {
  action: {},
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
  valid: true,
  validationErrors: "<value>",
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                   | [models.ModifyTeamFirewallConfigDraftRulesAction](../models/modifyteamfirewallconfigdraftrulesaction.md)                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `active`                                                                                                                   | *boolean*                                                                                                                  | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `conditionGroup`                                                                                                           | [models.ModifyTeamFirewallConfigDraftRulesConditionGroup](../models/modifyteamfirewallconfigdraftrulesconditiongroup.md)[] | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `description`                                                                                                              | *string*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `id`                                                                                                                       | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `name`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `valid`                                                                                                                    | *true*                                                                                                                     | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `validationErrors`                                                                                                         | *any*                                                                                                                      | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |