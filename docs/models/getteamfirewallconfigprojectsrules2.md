# GetTeamFirewallConfigProjectsRules2

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRules2 } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRules2 = {
  action: {},
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          op: "ex",
          type: "trusted_source",
        },
      ],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | [models.GetTeamFirewallConfigProjectsRulesSecurityAction](../models/getteamfirewallconfigprojectsrulessecurityaction.md)                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `active`                                                                                                                                   | *boolean*                                                                                                                                  | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `conditionGroup`                                                                                                                           | [models.GetTeamFirewallConfigProjectsRulesSecurityConditionGroup](../models/getteamfirewallconfigprojectsrulessecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `description`                                                                                                                              | *string*                                                                                                                                   | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `name`                                                                                                                                     | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `valid`                                                                                                                                    | *false*                                                                                                                                    | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `validationErrors`                                                                                                                         | *string*[]                                                                                                                                 | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |