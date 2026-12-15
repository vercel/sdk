# ListTeamFirewallConfigsRulesetsSecurity1

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesetsSecurity1 } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsRulesetsSecurity1 = {
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `active`                                                                                                                             | *boolean*                                                                                                                            | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `conditionGroup`                                                                                                                     | [models.ListTeamFirewallConfigsRulesetsSecurityConditionGroup](../models/listteamfirewallconfigsrulesetssecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `description`                                                                                                                        | *string*                                                                                                                             | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |
| `id`                                                                                                                                 | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `name`                                                                                                                               | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `action`                                                                                                                             | [models.ListTeamFirewallConfigsRulesetsSecurityResponseAction](../models/listteamfirewallconfigsrulesetssecurityresponseaction.md)   | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |