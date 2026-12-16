# GetTeamFirewallConfigRulesSecurityRateLimit

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesSecurityRateLimit } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesSecurityRateLimit = {
  algo: "fixed_window",
  keys: [
    "<value 1>",
  ],
  limit: 7769.67,
  window: 1912.09,
};
```

## Fields

| Field                                                                                                                                                        | Type                                                                                                                                                         | Required                                                                                                                                                     | Description                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                                     | [models.GetTeamFirewallConfigRulesSecurityResponse200ApplicationJSONAction](../models/getteamfirewallconfigrulessecurityresponse200applicationjsonaction.md) | :heavy_minus_sign:                                                                                                                                           | N/A                                                                                                                                                          |
| `algo`                                                                                                                                                       | [models.GetTeamFirewallConfigRulesSecurityAlgo](../models/getteamfirewallconfigrulessecurityalgo.md)                                                         | :heavy_check_mark:                                                                                                                                           | N/A                                                                                                                                                          |
| `keys`                                                                                                                                                       | *string*[]                                                                                                                                                   | :heavy_check_mark:                                                                                                                                           | N/A                                                                                                                                                          |
| `limit`                                                                                                                                                      | *number*                                                                                                                                                     | :heavy_check_mark:                                                                                                                                           | N/A                                                                                                                                                          |
| `window`                                                                                                                                                     | *number*                                                                                                                                                     | :heavy_check_mark:                                                                                                                                           | N/A                                                                                                                                                          |