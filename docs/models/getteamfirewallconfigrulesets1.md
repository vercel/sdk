# GetTeamFirewallConfigRulesets1

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesets1 } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesets1 = {
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `active`                                                                                                         | *boolean*                                                                                                        | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `conditionGroup`                                                                                                 | [models.GetTeamFirewallConfigRulesetsConditionGroup](../models/getteamfirewallconfigrulesetsconditiongroup.md)[] | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `description`                                                                                                    | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `id`                                                                                                             | *string*                                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `name`                                                                                                           | *string*                                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `action`                                                                                                         | [models.GetTeamFirewallConfigRulesetsAction](../models/getteamfirewallconfigrulesetsaction.md)                   | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |