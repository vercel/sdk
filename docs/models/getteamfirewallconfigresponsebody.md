# GetTeamFirewallConfigResponseBody

## Example Usage

```typescript
import { GetTeamFirewallConfigResponseBody } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigResponseBody = {
  changes: [
    {},
  ],
  firewallEnabled: false,
  id: "<id>",
  ips: [
    {
      action: "log",
      hostname: "knowledgeable-cafe.com",
      id: "<id>",
      ip: "61.219.99.86",
    },
  ],
  ownerId: "<id>",
  projectKey: "<value>",
  rules: [],
  updatedAt: "1735615076688",
  version: 3794.99,
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `botIdEnabled`                                                                             | *boolean*                                                                                  | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `botIdRoutes`                                                                              | [models.GetTeamFirewallConfigBotIdRoutes](../models/getteamfirewallconfigbotidroutes.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `changes`                                                                                  | [models.GetTeamFirewallConfigChanges](../models/getteamfirewallconfigchanges.md)[]         | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `conditions`                                                                               | [models.GetTeamFirewallConfigConditions](../models/getteamfirewallconfigconditions.md)[]   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `crs`                                                                                      | [models.GetTeamFirewallConfigCrs](../models/getteamfirewallconfigcrs.md)                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `firewallEnabled`                                                                          | *boolean*                                                                                  | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `id`                                                                                       | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `ips`                                                                                      | [models.GetTeamFirewallConfigIps](../models/getteamfirewallconfigips.md)[]                 | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `logHeaders`                                                                               | *models.GetTeamFirewallConfigLogHeaders*                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `managedRules`                                                                             | [models.GetTeamFirewallConfigManagedRules](../models/getteamfirewallconfigmanagedrules.md) | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `ownerId`                                                                                  | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `projectKey`                                                                               | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `rules`                                                                                    | *models.GetTeamFirewallConfigRules*[]                                                      | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `rulesets`                                                                                 | *models.GetTeamFirewallConfigRulesets*                                                     | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `updatedAt`                                                                                | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `version`                                                                                  | *number*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |