# ListTeamFirewallConfigsRules2

## Example Usage

```typescript
import { ListTeamFirewallConfigsRules2 } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRules2 = {
  action: {},
  active: true,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                       | [models.ListTeamFirewallConfigsRulesSecurityAction](../models/listteamfirewallconfigsrulessecurityaction.md)                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `active`                                                                                                                       | *boolean*                                                                                                                      | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `conditionGroup`                                                                                                               | [models.ListTeamFirewallConfigsRulesSecurityConditionGroup](../models/listteamfirewallconfigsrulessecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `description`                                                                                                                  | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `id`                                                                                                                           | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `name`                                                                                                                         | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `valid`                                                                                                                        | *false*                                                                                                                        | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `validationErrors`                                                                                                             | *string*[]                                                                                                                     | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |