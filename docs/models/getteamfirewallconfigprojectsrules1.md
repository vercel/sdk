# GetTeamFirewallConfigProjectsRules1

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRules1 } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRules1 = {
  action: {},
  active: true,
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
| `action`                                                                                                                   | [models.GetTeamFirewallConfigProjectsRulesAction](../models/getteamfirewallconfigprojectsrulesaction.md)                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `active`                                                                                                                   | *boolean*                                                                                                                  | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `conditionGroup`                                                                                                           | [models.GetTeamFirewallConfigProjectsRulesConditionGroup](../models/getteamfirewallconfigprojectsrulesconditiongroup.md)[] | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `description`                                                                                                              | *string*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `id`                                                                                                                       | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `name`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `valid`                                                                                                                    | *true*                                                                                                                     | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `validationErrors`                                                                                                         | *any*                                                                                                                      | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |