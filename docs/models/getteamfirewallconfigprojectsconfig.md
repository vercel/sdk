# GetTeamFirewallConfigProjectsConfig

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsConfig } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsConfig = {
  changes: [],
  firewallEnabled: true,
  id: "<id>",
  ips: [],
  ownerId: "<id>",
  projectKey: "<value>",
  rules: [
    {
      action: {},
      active: false,
      conditionGroup: [],
      id: "<id>",
      name: "<value>",
      valid: false,
      validationErrors: [
        "<value 1>",
        "<value 2>",
      ],
    },
  ],
  updatedAt: "1735682518761",
  version: 369.22,
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `botIdEnabled`                                                                                             | *boolean*                                                                                                  | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `botIdRoutes`                                                                                              | [models.GetTeamFirewallConfigProjectsBotIdRoutes](../models/getteamfirewallconfigprojectsbotidroutes.md)[] | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `changes`                                                                                                  | [models.GetTeamFirewallConfigProjectsChanges](../models/getteamfirewallconfigprojectschanges.md)[]         | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `conditions`                                                                                               | [models.GetTeamFirewallConfigProjectsConditions](../models/getteamfirewallconfigprojectsconditions.md)[]   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `crs`                                                                                                      | [models.GetTeamFirewallConfigProjectsCrs](../models/getteamfirewallconfigprojectscrs.md)                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `firewallEnabled`                                                                                          | *boolean*                                                                                                  | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `ips`                                                                                                      | [models.GetTeamFirewallConfigProjectsIps](../models/getteamfirewallconfigprojectsips.md)[]                 | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `logHeaders`                                                                                               | *models.GetTeamFirewallConfigProjectsLogHeaders*                                                           | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `managedRules`                                                                                             | [models.GetTeamFirewallConfigProjectsManagedRules](../models/getteamfirewallconfigprojectsmanagedrules.md) | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `ownerId`                                                                                                  | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `projectKey`                                                                                               | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `rules`                                                                                                    | *models.GetTeamFirewallConfigProjectsRules*[]                                                              | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `rulesets`                                                                                                 | *models.GetTeamFirewallConfigProjectsRulesets*                                                             | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `updatedAt`                                                                                                | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `version`                                                                                                  | *number*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |