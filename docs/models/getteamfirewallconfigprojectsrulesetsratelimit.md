# GetTeamFirewallConfigProjectsRulesetsRateLimit

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesetsRateLimit } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesetsRateLimit = {
  algo: "fixed_window",
  keys: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  limit: 3957.66,
  window: 6315.1,
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                       | [models.GetTeamFirewallConfigProjectsRulesetsSecurityResponseAction](../models/getteamfirewallconfigprojectsrulesetssecurityresponseaction.md) | :heavy_minus_sign:                                                                                                                             | N/A                                                                                                                                            |
| `algo`                                                                                                                                         | [models.GetTeamFirewallConfigProjectsRulesetsAlgo](../models/getteamfirewallconfigprojectsrulesetsalgo.md)                                     | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `keys`                                                                                                                                         | *string*[]                                                                                                                                     | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `limit`                                                                                                                                        | *number*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `window`                                                                                                                                       | *number*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |