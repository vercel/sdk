# UpdateTeamFirewallConfigRulesets2

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesets2 } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesets2 = {
  action: "redirect",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                             | [models.UpdateTeamFirewallConfigRulesetsSecurityAction](../models/updateteamfirewallconfigrulesetssecurityaction.md) | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `actionDuration`                                                                                                     | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `bypassSystem`                                                                                                       | *boolean*                                                                                                            | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `logHeaders`                                                                                                         | *models.UpdateTeamFirewallConfigRulesetsLogHeaders*                                                                  | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `rateLimit`                                                                                                          | [models.UpdateTeamFirewallConfigRulesetsRateLimit](../models/updateteamfirewallconfigrulesetsratelimit.md)           | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `redirect`                                                                                                           | [models.UpdateTeamFirewallConfigRulesetsRedirect](../models/updateteamfirewallconfigrulesetsredirect.md)             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |