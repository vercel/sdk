# ListTeamFirewallConfigsRulesets1

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesets1 } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRulesets1 = {
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `active`                                                                                                             | *boolean*                                                                                                            | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `conditionGroup`                                                                                                     | [models.ListTeamFirewallConfigsRulesetsConditionGroup](../models/listteamfirewallconfigsrulesetsconditiongroup.md)[] | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `description`                                                                                                        | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `id`                                                                                                                 | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `name`                                                                                                               | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `action`                                                                                                             | [models.ListTeamFirewallConfigsRulesetsAction](../models/listteamfirewallconfigsrulesetsaction.md)                   | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |