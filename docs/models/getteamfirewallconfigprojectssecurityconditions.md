# GetTeamFirewallConfigProjectsSecurityConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsSecurityConditions } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsSecurityConditions = {
  op: "inc",
  type: "bot_status",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                      | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `neg`                                                                                                      | *boolean*                                                                                                  | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `op`                                                                                                       | [models.GetTeamFirewallConfigProjectsOp](../models/getteamfirewallconfigprojectsop.md)                     | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | [models.GetTeamFirewallConfigProjectsSecurityType](../models/getteamfirewallconfigprojectssecuritytype.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `value`                                                                                                    | *models.GetTeamFirewallConfigProjectsValue*                                                                | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |