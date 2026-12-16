# GetTeamFirewallConfigRulesetsConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesetsConditions } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesetsConditions = {
  op: "suf",
  type: "protocol",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `key`                                                                                      | *string*                                                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `neg`                                                                                      | *boolean*                                                                                  | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `op`                                                                                       | [models.GetTeamFirewallConfigRulesetsOp](../models/getteamfirewallconfigrulesetsop.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `type`                                                                                     | [models.GetTeamFirewallConfigRulesetsType](../models/getteamfirewallconfigrulesetstype.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `value`                                                                                    | *models.GetTeamFirewallConfigRulesetsValue*                                                | :heavy_minus_sign:                                                                         | N/A                                                                                        |