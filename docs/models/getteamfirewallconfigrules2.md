# GetTeamFirewallConfigRules2

## Example Usage

```typescript
import { GetTeamFirewallConfigRules2 } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRules2 = {
  action: {},
  active: true,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [
    "<value 1>",
    "<value 2>",
  ],
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                   | [models.GetTeamFirewallConfigRulesSecurityAction](../models/getteamfirewallconfigrulessecurityaction.md)                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `active`                                                                                                                   | *boolean*                                                                                                                  | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `conditionGroup`                                                                                                           | [models.GetTeamFirewallConfigRulesSecurityConditionGroup](../models/getteamfirewallconfigrulessecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `description`                                                                                                              | *string*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `id`                                                                                                                       | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `name`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `valid`                                                                                                                    | *false*                                                                                                                    | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `validationErrors`                                                                                                         | *string*[]                                                                                                                 | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |