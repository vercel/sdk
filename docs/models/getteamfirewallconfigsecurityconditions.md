# GetTeamFirewallConfigSecurityConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigSecurityConditions } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigSecurityConditions = {
  op: "pre",
  type: "user_agent",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `key`                                                                                      | *string*                                                                                   | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `neg`                                                                                      | *boolean*                                                                                  | :heavy_minus_sign:                                                                         | N/A                                                                                        |
| `op`                                                                                       | [models.GetTeamFirewallConfigOp](../models/getteamfirewallconfigop.md)                     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `type`                                                                                     | [models.GetTeamFirewallConfigSecurityType](../models/getteamfirewallconfigsecuritytype.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `value`                                                                                    | *models.GetTeamFirewallConfigValue*                                                        | :heavy_minus_sign:                                                                         | N/A                                                                                        |