# GetTeamFirewallConfigRulesets2

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesets2 } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesets2 = {
  action: "log",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                       | [models.GetTeamFirewallConfigRulesetsSecurityAction](../models/getteamfirewallconfigrulesetssecurityaction.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `actionDuration`                                                                                               | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `bypassSystem`                                                                                                 | *boolean*                                                                                                      | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `logHeaders`                                                                                                   | *models.GetTeamFirewallConfigRulesetsLogHeaders*                                                               | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `rateLimit`                                                                                                    | [models.GetTeamFirewallConfigRulesetsRateLimit](../models/getteamfirewallconfigrulesetsratelimit.md)           | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `redirect`                                                                                                     | [models.GetTeamFirewallConfigRulesetsRedirect](../models/getteamfirewallconfigrulesetsredirect.md)             | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |