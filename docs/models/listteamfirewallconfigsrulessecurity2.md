# ListTeamFirewallConfigsRulesSecurity2

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesSecurity2 } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsRulesSecurity2 = {
  action: {},
  active: true,
  conditionGroup: [
    {
      conditions: [],
    },
  ],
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

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                             | [models.ListTeamFirewallConfigsRulesSecurityResponse200Action](../models/listteamfirewallconfigsrulessecurityresponse200action.md)                   | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `active`                                                                                                                                             | *boolean*                                                                                                                                            | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `conditionGroup`                                                                                                                                     | [models.ListTeamFirewallConfigsRulesSecurityResponse200ConditionGroup](../models/listteamfirewallconfigsrulessecurityresponse200conditiongroup.md)[] | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `description`                                                                                                                                        | *string*                                                                                                                                             | :heavy_minus_sign:                                                                                                                                   | N/A                                                                                                                                                  |
| `id`                                                                                                                                                 | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `name`                                                                                                                                               | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `valid`                                                                                                                                              | *false*                                                                                                                                              | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `validationErrors`                                                                                                                                   | *string*[]                                                                                                                                           | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |