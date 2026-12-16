# UpdateTeamFirewallConfigRulesSecurityConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesSecurityConditions } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesSecurityConditions = {
  op: "lt",
  type: "ip_address",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                      | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `neg`                                                                                                      | *boolean*                                                                                                  | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `op`                                                                                                       | [models.UpdateTeamFirewallConfigRulesSecurityOp](../models/updateteamfirewallconfigrulessecurityop.md)     | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | [models.UpdateTeamFirewallConfigRulesSecurityType](../models/updateteamfirewallconfigrulessecuritytype.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `value`                                                                                                    | *models.UpdateTeamFirewallConfigRulesSecurityValue*                                                        | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |