# ModifyTeamFirewallConfigDraftSecurityConditions

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftSecurityConditions } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftSecurityConditions = {
  op: "re",
  type: "region",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                      | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `neg`                                                                                                      | *boolean*                                                                                                  | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `op`                                                                                                       | [models.ModifyTeamFirewallConfigDraftOp](../models/modifyteamfirewallconfigdraftop.md)                     | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | [models.ModifyTeamFirewallConfigDraftSecurityType](../models/modifyteamfirewallconfigdraftsecuritytype.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `value`                                                                                                    | *models.ModifyTeamFirewallConfigDraftValue*                                                                | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |