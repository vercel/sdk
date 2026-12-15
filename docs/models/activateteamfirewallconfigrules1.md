# ActivateTeamFirewallConfigRules1

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRules1 } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRules1 = {
  action: {},
  active: true,
  conditionGroup: [
    {
      conditions: [],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: true,
  validationErrors: "<value>",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                             | [models.ActivateTeamFirewallConfigRulesAction](../models/activateteamfirewallconfigrulesaction.md)                   | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `active`                                                                                                             | *boolean*                                                                                                            | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `conditionGroup`                                                                                                     | [models.ActivateTeamFirewallConfigRulesConditionGroup](../models/activateteamfirewallconfigrulesconditiongroup.md)[] | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `description`                                                                                                        | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `id`                                                                                                                 | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `name`                                                                                                               | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `valid`                                                                                                              | *true*                                                                                                               | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `validationErrors`                                                                                                   | *any*                                                                                                                | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |