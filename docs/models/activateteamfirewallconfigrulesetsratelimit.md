# ActivateTeamFirewallConfigRulesetsRateLimit

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRulesetsRateLimit } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRulesetsRateLimit = {
  algo: "fixed_window",
  keys: [
    "<value 1>",
    "<value 2>",
  ],
  limit: 9928.07,
  window: 8209.11,
};
```

## Fields

| Field                                                                                                                                    | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                 | [models.ActivateTeamFirewallConfigRulesetsSecurityResponseAction](../models/activateteamfirewallconfigrulesetssecurityresponseaction.md) | :heavy_minus_sign:                                                                                                                       | N/A                                                                                                                                      |
| `algo`                                                                                                                                   | [models.ActivateTeamFirewallConfigRulesetsAlgo](../models/activateteamfirewallconfigrulesetsalgo.md)                                     | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |
| `keys`                                                                                                                                   | *string*[]                                                                                                                               | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |
| `limit`                                                                                                                                  | *number*                                                                                                                                 | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |
| `window`                                                                                                                                 | *number*                                                                                                                                 | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |