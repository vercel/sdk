# ListTeamFirewallConfigsRules1

## Example Usage

```typescript
import { ListTeamFirewallConfigsRules1 } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRules1 = {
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

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                       | [models.ListTeamFirewallConfigsRulesAction](../models/listteamfirewallconfigsrulesaction.md)                   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `active`                                                                                                       | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `conditionGroup`                                                                                               | [models.ListTeamFirewallConfigsRulesConditionGroup](../models/listteamfirewallconfigsrulesconditiongroup.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `description`                                                                                                  | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `id`                                                                                                           | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `name`                                                                                                         | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `valid`                                                                                                        | *true*                                                                                                         | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `validationErrors`                                                                                             | *any*                                                                                                          | :heavy_check_mark:                                                                                             | N/A                                                                                                            |