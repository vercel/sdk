# ActivateTeamFirewallConfigRules2

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRules2 } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRules2 = {
  action: {},
  active: false,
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

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                             | [models.ActivateTeamFirewallConfigRulesSecurityAction](../models/activateteamfirewallconfigrulessecurityaction.md)                   | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `active`                                                                                                                             | *boolean*                                                                                                                            | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `conditionGroup`                                                                                                                     | [models.ActivateTeamFirewallConfigRulesSecurityConditionGroup](../models/activateteamfirewallconfigrulessecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `description`                                                                                                                        | *string*                                                                                                                             | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |
| `id`                                                                                                                                 | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `name`                                                                                                                               | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `valid`                                                                                                                              | *false*                                                                                                                              | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `validationErrors`                                                                                                                   | *string*[]                                                                                                                           | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |