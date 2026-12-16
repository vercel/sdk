# UpdateTeamFirewallConfigRulesetsConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesetsConditions } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesetsConditions = {
  op: "re",
  type: "bot_protection",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `key`                                                                                            | *string*                                                                                         | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `neg`                                                                                            | *boolean*                                                                                        | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `op`                                                                                             | [models.UpdateTeamFirewallConfigRulesetsOp](../models/updateteamfirewallconfigrulesetsop.md)     | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `type`                                                                                           | [models.UpdateTeamFirewallConfigRulesetsType](../models/updateteamfirewallconfigrulesetstype.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `value`                                                                                          | *models.UpdateTeamFirewallConfigRulesetsValue*                                                   | :heavy_minus_sign:                                                                               | N/A                                                                                              |