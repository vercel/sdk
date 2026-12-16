# ListTeamFirewallConfigsRulesSecurityConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesSecurityConditions } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRulesSecurityConditions = {
  op: "gte",
  type: "response_header",
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                    | *string*                                                                                                 | :heavy_minus_sign:                                                                                       | N/A                                                                                                      |
| `neg`                                                                                                    | *boolean*                                                                                                | :heavy_minus_sign:                                                                                       | N/A                                                                                                      |
| `op`                                                                                                     | [models.ListTeamFirewallConfigsRulesSecurityOp](../models/listteamfirewallconfigsrulessecurityop.md)     | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `type`                                                                                                   | [models.ListTeamFirewallConfigsRulesSecurityType](../models/listteamfirewallconfigsrulessecuritytype.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `value`                                                                                                  | *models.ListTeamFirewallConfigsRulesSecurityValue*                                                       | :heavy_minus_sign:                                                                                       | N/A                                                                                                      |