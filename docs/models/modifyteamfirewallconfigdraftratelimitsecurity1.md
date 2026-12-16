# ModifyTeamFirewallConfigDraftRateLimitSecurity1

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRateLimitSecurity1 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRateLimitSecurity1 = {
  algo: "token_bucket",
  window: 6474.67,
  limit: 5068.61,
  keys: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `algo`                                                                                                                       | [models.ModifyTeamFirewallConfigDraftRateLimitSecurityAlgo](../models/modifyteamfirewallconfigdraftratelimitsecurityalgo.md) | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `window`                                                                                                                     | *number*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `limit`                                                                                                                      | *number*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `keys`                                                                                                                       | *string*[]                                                                                                                   | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `action`                                                                                                                     | *models.ModifyTeamFirewallConfigDraftRateLimitSecurityAction*                                                                | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |