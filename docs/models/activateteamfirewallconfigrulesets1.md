# ActivateTeamFirewallConfigRulesets1

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRulesets1 } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRulesets1 = {
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          op: "re",
          type: "geo_as_number",
        },
      ],
    },
  ],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `active`                                                                                                                   | *boolean*                                                                                                                  | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `conditionGroup`                                                                                                           | [models.ActivateTeamFirewallConfigRulesetsConditionGroup](../models/activateteamfirewallconfigrulesetsconditiongroup.md)[] | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `description`                                                                                                              | *string*                                                                                                                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |
| `id`                                                                                                                       | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `name`                                                                                                                     | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |
| `action`                                                                                                                   | [models.ActivateTeamFirewallConfigRulesetsAction](../models/activateteamfirewallconfigrulesetsaction.md)                   | :heavy_minus_sign:                                                                                                         | N/A                                                                                                                        |