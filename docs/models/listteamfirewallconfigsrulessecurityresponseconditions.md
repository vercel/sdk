# ListTeamFirewallConfigsRulesSecurityResponseConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesSecurityResponseConditions } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsRulesSecurityResponseConditions = {
  op: "gte",
  type: "ip_address",
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `key`                                                                                                                    | *string*                                                                                                                 | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `neg`                                                                                                                    | *boolean*                                                                                                                | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `op`                                                                                                                     | [models.ListTeamFirewallConfigsRulesSecurityResponseOp](../models/listteamfirewallconfigsrulessecurityresponseop.md)     | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `type`                                                                                                                   | [models.ListTeamFirewallConfigsRulesSecurityResponseType](../models/listteamfirewallconfigsrulessecurityresponsetype.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `value`                                                                                                                  | *models.ListTeamFirewallConfigsRulesSecurityResponseValue*                                                               | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |