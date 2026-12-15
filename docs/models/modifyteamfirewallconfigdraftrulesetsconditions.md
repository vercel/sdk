# ModifyTeamFirewallConfigDraftRulesetsConditions

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRulesetsConditions } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRulesetsConditions = {
  op: "eq",
  type: "ruleset",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                      | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `neg`                                                                                                      | *boolean*                                                                                                  | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `op`                                                                                                       | [models.ModifyTeamFirewallConfigDraftRulesetsOp](../models/modifyteamfirewallconfigdraftrulesetsop.md)     | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | [models.ModifyTeamFirewallConfigDraftRulesetsType](../models/modifyteamfirewallconfigdraftrulesetstype.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `value`                                                                                                    | *models.ModifyTeamFirewallConfigDraftRulesetsValue*                                                        | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |