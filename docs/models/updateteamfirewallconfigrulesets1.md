# UpdateTeamFirewallConfigRulesets1

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesets1 } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesets1 = {
  active: true,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `active`                                                                                                               | *boolean*                                                                                                              | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `conditionGroup`                                                                                                       | [models.UpdateTeamFirewallConfigRulesetsConditionGroup](../models/updateteamfirewallconfigrulesetsconditiongroup.md)[] | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `description`                                                                                                          | *string*                                                                                                               | :heavy_minus_sign:                                                                                                     | N/A                                                                                                                    |
| `id`                                                                                                                   | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `name`                                                                                                                 | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `action`                                                                                                               | [models.UpdateTeamFirewallConfigRulesetsAction](../models/updateteamfirewallconfigrulesetsaction.md)                   | :heavy_minus_sign:                                                                                                     | N/A                                                                                                                    |