# GetTeamFirewallConfigRules1

## Example Usage

```typescript
import { GetTeamFirewallConfigRules1 } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRules1 = {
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

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                   | [models.GetTeamFirewallConfigRulesAction](../models/getteamfirewallconfigrulesaction.md)                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `active`                                                                                                   | *boolean*                                                                                                  | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `conditionGroup`                                                                                           | [models.GetTeamFirewallConfigRulesConditionGroup](../models/getteamfirewallconfigrulesconditiongroup.md)[] | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `description`                                                                                              | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `name`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `valid`                                                                                                    | *true*                                                                                                     | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `validationErrors`                                                                                         | *any*                                                                                                      | :heavy_check_mark:                                                                                         | N/A                                                                                                        |