# ModifyTeamFirewallConfigDraftRateLimit1

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRateLimit1 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRateLimit1 = {
  algo: "token_bucket",
  window: 9648.47,
  limit: 3992.71,
  keys: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `algo`                                                                                                       | [models.ModifyTeamFirewallConfigDraftRateLimitAlgo](../models/modifyteamfirewallconfigdraftratelimitalgo.md) | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `window`                                                                                                     | *number*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `limit`                                                                                                      | *number*                                                                                                     | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `keys`                                                                                                       | *string*[]                                                                                                   | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `action`                                                                                                     | *models.ModifyTeamFirewallConfigDraftRateLimitAction*                                                        | :heavy_minus_sign:                                                                                           | N/A                                                                                                          |