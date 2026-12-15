# UpdateTeamFirewallConfigRulesConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesConditions } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesConditions = {
  op: "list",
  type: "region",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `key`                                                                                      | *string*                                                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `neg`                                                                                      | *boolean*                                                                                  | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `op`                                                                                       | [models.UpdateTeamFirewallConfigRulesOp](../models/updateteamfirewallconfigrulesop.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `type`                                                                                     | [models.UpdateTeamFirewallConfigRulesType](../models/updateteamfirewallconfigrulestype.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `value`                                                                                    | *models.UpdateTeamFirewallConfigRulesValue*                                                | :heavy_minus_sign:                                                                         | N/A                                                                                        |