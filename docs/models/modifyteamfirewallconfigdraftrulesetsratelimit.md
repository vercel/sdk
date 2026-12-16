# ModifyTeamFirewallConfigDraftRulesetsRateLimit

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRulesetsRateLimit } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRulesetsRateLimit = {
  algo: "token_bucket",
  keys: [
    "<value 1>",
  ],
  limit: 842.08,
  window: 2985.7,
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                       | [models.ModifyTeamFirewallConfigDraftRulesetsSecurityResponseAction](../models/modifyteamfirewallconfigdraftrulesetssecurityresponseaction.md) | :heavy_minus_sign:                                                                                                                             | N/A                                                                                                                                            |
| `algo`                                                                                                                                         | [models.ModifyTeamFirewallConfigDraftRulesetsAlgo](../models/modifyteamfirewallconfigdraftrulesetsalgo.md)                                     | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `keys`                                                                                                                                         | *string*[]                                                                                                                                     | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `limit`                                                                                                                                        | *number*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `window`                                                                                                                                       | *number*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |