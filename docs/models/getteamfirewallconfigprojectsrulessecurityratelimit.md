# GetTeamFirewallConfigProjectsRulesSecurityRateLimit

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesSecurityRateLimit } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesSecurityRateLimit = {
  algo: "token_bucket",
  keys: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  limit: 2585.28,
  window: 3845.32,
};
```

## Fields

| Field                                                                                                                                                                        | Type                                                                                                                                                                         | Required                                                                                                                                                                     | Description                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                                                     | [models.GetTeamFirewallConfigProjectsRulesSecurityResponse200ApplicationJSONAction](../models/getteamfirewallconfigprojectsrulessecurityresponse200applicationjsonaction.md) | :heavy_minus_sign:                                                                                                                                                           | N/A                                                                                                                                                                          |
| `algo`                                                                                                                                                                       | [models.GetTeamFirewallConfigProjectsRulesSecurityAlgo](../models/getteamfirewallconfigprojectsrulessecurityalgo.md)                                                         | :heavy_check_mark:                                                                                                                                                           | N/A                                                                                                                                                                          |
| `keys`                                                                                                                                                                       | *string*[]                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                           | N/A                                                                                                                                                                          |
| `limit`                                                                                                                                                                      | *number*                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                           | N/A                                                                                                                                                                          |
| `window`                                                                                                                                                                     | *number*                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                           | N/A                                                                                                                                                                          |