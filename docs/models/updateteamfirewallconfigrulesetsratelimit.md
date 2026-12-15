# UpdateTeamFirewallConfigRulesetsRateLimit

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesetsRateLimit } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesetsRateLimit = {
  algo: "token_bucket",
  keys: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  limit: 820.13,
  window: 7482.76,
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                             | [models.UpdateTeamFirewallConfigRulesetsSecurityResponseAction](../models/updateteamfirewallconfigrulesetssecurityresponseaction.md) | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |
| `algo`                                                                                                                               | [models.UpdateTeamFirewallConfigRulesetsAlgo](../models/updateteamfirewallconfigrulesetsalgo.md)                                     | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `keys`                                                                                                                               | *string*[]                                                                                                                           | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `limit`                                                                                                                              | *number*                                                                                                                             | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `window`                                                                                                                             | *number*                                                                                                                             | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |