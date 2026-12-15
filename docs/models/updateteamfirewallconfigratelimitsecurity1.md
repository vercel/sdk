# UpdateTeamFirewallConfigRateLimitSecurity1

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRateLimitSecurity1 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRateLimitSecurity1 = {
  algo: "token_bucket",
  window: 9754.69,
  limit: 4073.74,
  keys: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `algo`                                                                                                             | [models.UpdateTeamFirewallConfigRateLimitSecurityAlgo](../models/updateteamfirewallconfigratelimitsecurityalgo.md) | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `window`                                                                                                           | *number*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `limit`                                                                                                            | *number*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `keys`                                                                                                             | *string*[]                                                                                                         | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `action`                                                                                                           | *models.UpdateTeamFirewallConfigRateLimitSecurityAction*                                                           | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |