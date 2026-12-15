# GetTeamFirewallConfigRulesetsSecurityRateLimit

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesetsSecurityRateLimit } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesetsSecurityRateLimit = {
  algo: "token_bucket",
  keys: [
    "<value 1>",
    "<value 2>",
  ],
  limit: 9408.14,
  window: 4256.42,
};
```

## Fields

| Field                                                                                                                                                              | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                                           | [models.GetTeamFirewallConfigRulesetsSecurityResponse200ApplicationJSONAction](../models/getteamfirewallconfigrulesetssecurityresponse200applicationjsonaction.md) | :heavy_minus_sign:                                                                                                                                                 | N/A                                                                                                                                                                |
| `algo`                                                                                                                                                             | [models.GetTeamFirewallConfigRulesetsSecurityAlgo](../models/getteamfirewallconfigrulesetssecurityalgo.md)                                                         | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `keys`                                                                                                                                                             | *string*[]                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `limit`                                                                                                                                                            | *number*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |
| `window`                                                                                                                                                           | *number*                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                 | N/A                                                                                                                                                                |