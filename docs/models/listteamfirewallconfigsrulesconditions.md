# ListTeamFirewallConfigsRulesConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesConditions } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRulesConditions = {
  op: "lt",
  type: "method",
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `key`                                                                                    | *string*                                                                                 | :heavy_minus_sign:                                                                       | N/A                                                                                      |
| `neg`                                                                                    | *boolean*                                                                                | :heavy_minus_sign:                                                                       | N/A                                                                                      |
| `op`                                                                                     | [models.ListTeamFirewallConfigsRulesOp](../models/listteamfirewallconfigsrulesop.md)     | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `type`                                                                                   | [models.ListTeamFirewallConfigsRulesType](../models/listteamfirewallconfigsrulestype.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `value`                                                                                  | *models.ListTeamFirewallConfigsRulesValue*                                               | :heavy_minus_sign:                                                                       | N/A                                                                                      |