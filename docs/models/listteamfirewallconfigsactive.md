# ListTeamFirewallConfigsActive

## Example Usage

```typescript
import { ListTeamFirewallConfigsActive } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsActive = {
  changes: [],
  firewallEnabled: true,
  id: "<id>",
  ips: [
    {
      action: "bypass",
      hostname: "remorseful-provision.biz",
      id: "<id>",
      ip: "d88c:3c07:b573:e443:6665:af5a:c3de:a2b8",
    },
  ],
  ownerId: "<id>",
  projectKey: "<value>",
  rules: [],
  updatedAt: "1735632025942",
  version: 4142.56,
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `botIdEnabled`                                                                                 | *boolean*                                                                                      | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `botIdRoutes`                                                                                  | [models.ListTeamFirewallConfigsBotIdRoutes](../models/listteamfirewallconfigsbotidroutes.md)[] | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `changes`                                                                                      | [models.ListTeamFirewallConfigsChanges](../models/listteamfirewallconfigschanges.md)[]         | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `conditions`                                                                                   | [models.ListTeamFirewallConfigsConditions](../models/listteamfirewallconfigsconditions.md)[]   | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `crs`                                                                                          | [models.ListTeamFirewallConfigsCrs](../models/listteamfirewallconfigscrs.md)                   | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `firewallEnabled`                                                                              | *boolean*                                                                                      | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `id`                                                                                           | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `ips`                                                                                          | [models.ListTeamFirewallConfigsIps](../models/listteamfirewallconfigsips.md)[]                 | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `logHeaders`                                                                                   | *models.ListTeamFirewallConfigsLogHeaders*                                                     | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `managedRules`                                                                                 | [models.ListTeamFirewallConfigsManagedRules](../models/listteamfirewallconfigsmanagedrules.md) | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `ownerId`                                                                                      | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `projectKey`                                                                                   | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `rules`                                                                                        | *models.ListTeamFirewallConfigsRules*[]                                                        | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `rulesets`                                                                                     | *models.ListTeamFirewallConfigsRulesets*                                                       | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `updatedAt`                                                                                    | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `version`                                                                                      | *number*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |