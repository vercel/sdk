# GetTeamFirewallConfigRulesetsRateLimit

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesetsRateLimit } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesetsRateLimit = {
  algo: "token_bucket",
  keys: [
    "<value 1>",
    "<value 2>",
  ],
  limit: 6842.76,
  window: 378.72,
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                       | [models.GetTeamFirewallConfigRulesetsSecurityResponseAction](../models/getteamfirewallconfigrulesetssecurityresponseaction.md) | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `algo`                                                                                                                         | [models.GetTeamFirewallConfigRulesetsAlgo](../models/getteamfirewallconfigrulesetsalgo.md)                                     | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `keys`                                                                                                                         | *string*[]                                                                                                                     | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `limit`                                                                                                                        | *number*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `window`                                                                                                                       | *number*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |