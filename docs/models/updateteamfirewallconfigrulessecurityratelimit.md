# UpdateTeamFirewallConfigRulesSecurityRateLimit

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesSecurityRateLimit } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesSecurityRateLimit = {
  algo: "token_bucket",
  keys: [
    "<value 1>",
    "<value 2>",
  ],
  limit: 8213.65,
  window: 510.46,
};
```

## Fields

| Field                                                                                                                                                              | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                                           | [models.UpdateTeamFirewallConfigRulesSecurityResponse200ApplicationJSONAction](../models/updateteamfirewallconfigrulessecurityresponse200applicationjsonaction.md) | :heavy_minus_sign:                                                                                                                                                 | N/A                                                                                                                                                                |
| `algo`                                                                                                                                                             | [models.UpdateTeamFirewallConfigRulesSecurityAlgo](../models/updateteamfirewallconfigrulessecurityalgo.md)                                                         | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `keys`                                                                                                                                                             | *string*[]                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `limit`                                                                                                                                                            | *number*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `window`                                                                                                                                                           | *number*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |