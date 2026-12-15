# UpdateTeamFirewallConfigResponseBody

## Example Usage

```typescript
import { UpdateTeamFirewallConfigResponseBody } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigResponseBody = {
  changes: [],
  firewallEnabled: false,
  id: "<id>",
  ips: [
    {
      action: "log",
      hostname: "ordinary-metabolite.name",
      id: "<id>",
      ip: "e4b3:d0ff:0d6c:bcec:bae8:881a:8ae8:d0fc",
    },
  ],
  ownerId: "<id>",
  projectKey: "<value>",
  rules: [],
  updatedAt: "1735657852090",
  version: 5013.26,
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `botIdEnabled`                                                                                   | *boolean*                                                                                        | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `botIdRoutes`                                                                                    | [models.UpdateTeamFirewallConfigBotIdRoutes](../models/updateteamfirewallconfigbotidroutes.md)[] | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `changes`                                                                                        | [models.UpdateTeamFirewallConfigChanges](../models/updateteamfirewallconfigchanges.md)[]         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `conditions`                                                                                     | [models.UpdateTeamFirewallConfigConditions](../models/updateteamfirewallconfigconditions.md)[]   | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `crs`                                                                                            | [models.UpdateTeamFirewallConfigCrs](../models/updateteamfirewallconfigcrs.md)                   | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `firewallEnabled`                                                                                | *boolean*                                                                                        | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `id`                                                                                             | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `ips`                                                                                            | [models.UpdateTeamFirewallConfigIps](../models/updateteamfirewallconfigips.md)[]                 | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `logHeaders`                                                                                     | *models.UpdateTeamFirewallConfigLogHeaders*                                                      | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `managedRules`                                                                                   | [models.UpdateTeamFirewallConfigManagedRules](../models/updateteamfirewallconfigmanagedrules.md) | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `ownerId`                                                                                        | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `projectKey`                                                                                     | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `rules`                                                                                          | *models.UpdateTeamFirewallConfigRules*[]                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `rulesets`                                                                                       | *models.UpdateTeamFirewallConfigRulesets*                                                        | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `updatedAt`                                                                                      | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `version`                                                                                        | *number*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |