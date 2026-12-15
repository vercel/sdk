# GetTeamFirewallConfigProjectsRulesetsConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesetsConditions } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesetsConditions = {
  op: "ninc",
  type: "response_code",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                      | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `neg`                                                                                                      | *boolean*                                                                                                  | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `op`                                                                                                       | [models.GetTeamFirewallConfigProjectsRulesetsOp](../models/getteamfirewallconfigprojectsrulesetsop.md)     | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | [models.GetTeamFirewallConfigProjectsRulesetsType](../models/getteamfirewallconfigprojectsrulesetstype.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `value`                                                                                                    | *models.GetTeamFirewallConfigProjectsRulesetsValue*                                                        | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |