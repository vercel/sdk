# ActivateTeamFirewallConfigResponseBody

## Example Usage

```typescript
import { ActivateTeamFirewallConfigResponseBody } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigResponseBody = {
  changes: [
    {},
  ],
  firewallEnabled: false,
  id: "<id>",
  ips: [
    {
      action: "challenge",
      hostname: "profitable-pension.net",
      id: "<id>",
      ip: "84.7.211.88",
    },
  ],
  ownerId: "<id>",
  projectKey: "<value>",
  rules: [
    {
      action: {},
      active: true,
      conditionGroup: [],
      id: "<id>",
      name: "<value>",
      valid: false,
      validationErrors: [],
    },
  ],
  updatedAt: "1735672184732",
  version: 8976.01,
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `botIdEnabled`                                                                                       | *boolean*                                                                                            | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `botIdRoutes`                                                                                        | [models.ActivateTeamFirewallConfigBotIdRoutes](../models/activateteamfirewallconfigbotidroutes.md)[] | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `changes`                                                                                            | [models.ActivateTeamFirewallConfigChanges](../models/activateteamfirewallconfigchanges.md)[]         | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `conditions`                                                                                         | [models.ActivateTeamFirewallConfigConditions](../models/activateteamfirewallconfigconditions.md)[]   | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `crs`                                                                                                | [models.ActivateTeamFirewallConfigCrs](../models/activateteamfirewallconfigcrs.md)                   | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `firewallEnabled`                                                                                    | *boolean*                                                                                            | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `id`                                                                                                 | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `ips`                                                                                                | [models.ActivateTeamFirewallConfigIps](../models/activateteamfirewallconfigips.md)[]                 | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `logHeaders`                                                                                         | *models.ActivateTeamFirewallConfigLogHeaders*                                                        | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `managedRules`                                                                                       | [models.ActivateTeamFirewallConfigManagedRules](../models/activateteamfirewallconfigmanagedrules.md) | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `ownerId`                                                                                            | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `projectKey`                                                                                         | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `rules`                                                                                              | *models.ActivateTeamFirewallConfigRules*[]                                                           | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `rulesets`                                                                                           | *models.ActivateTeamFirewallConfigRulesets*                                                          | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `updatedAt`                                                                                          | *string*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `version`                                                                                            | *number*                                                                                             | :heavy_check_mark:                                                                                   | N/A                                                                                                  |