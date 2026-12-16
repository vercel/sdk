# UpdateTeamFirewallConfigRateLimit1

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRateLimit1 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRateLimit1 = {
  algo: "token_bucket",
  window: 655.63,
  limit: 2733.27,
  keys: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `algo`                                                                                             | [models.UpdateTeamFirewallConfigRateLimitAlgo](../models/updateteamfirewallconfigratelimitalgo.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `window`                                                                                           | *number*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `limit`                                                                                            | *number*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `keys`                                                                                             | *string*[]                                                                                         | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `action`                                                                                           | *models.UpdateTeamFirewallConfigRateLimitAction*                                                   | :heavy_minus_sign:                                                                                 | N/A                                                                                                |