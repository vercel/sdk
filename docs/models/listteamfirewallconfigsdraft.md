# ListTeamFirewallConfigsDraft

## Example Usage

```typescript
import { ListTeamFirewallConfigsDraft } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsDraft = {
  changes: [
    {},
  ],
  firewallEnabled: true,
  id: "<id>",
  ips: [
    {
      action: "challenge",
      hostname: "unknown-rationale.biz",
      id: "<id>",
      ip: "84.31.41.55",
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
      valid: true,
      validationErrors: null,
    },
  ],
  updatedAt: "1735631618950",
  version: 2478.07,
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `botIdEnabled`                                                                                                 | *boolean*                                                                                                      | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `botIdRoutes`                                                                                                  | [models.ListTeamFirewallConfigsSecurityBotIdRoutes](../models/listteamfirewallconfigssecuritybotidroutes.md)[] | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `changes`                                                                                                      | [models.ListTeamFirewallConfigsSecurityChanges](../models/listteamfirewallconfigssecuritychanges.md)[]         | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `conditions`                                                                                                   | [models.ListTeamFirewallConfigsSecurityConditions](../models/listteamfirewallconfigssecurityconditions.md)[]   | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `crs`                                                                                                          | [models.ListTeamFirewallConfigsSecurityCrs](../models/listteamfirewallconfigssecuritycrs.md)                   | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `firewallEnabled`                                                                                              | *boolean*                                                                                                      | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `id`                                                                                                           | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `ips`                                                                                                          | [models.ListTeamFirewallConfigsSecurityIps](../models/listteamfirewallconfigssecurityips.md)[]                 | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `logHeaders`                                                                                                   | *models.ListTeamFirewallConfigsSecurityLogHeaders*                                                             | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `managedRules`                                                                                                 | [models.ListTeamFirewallConfigsSecurityManagedRules](../models/listteamfirewallconfigssecuritymanagedrules.md) | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `ownerId`                                                                                                      | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `projectKey`                                                                                                   | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `rules`                                                                                                        | *models.ListTeamFirewallConfigsSecurityRules*[]                                                                | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `rulesets`                                                                                                     | *models.ListTeamFirewallConfigsSecurityRulesets*                                                               | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `updatedAt`                                                                                                    | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `version`                                                                                                      | *number*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |