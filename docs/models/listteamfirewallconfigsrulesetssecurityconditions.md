# ListTeamFirewallConfigsRulesetsSecurityConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesetsSecurityConditions } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsRulesetsSecurityConditions = {
  op: "eq",
  type: "bot_category",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                          | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `neg`                                                                                                          | *boolean*                                                                                                      | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `op`                                                                                                           | [models.ListTeamFirewallConfigsRulesetsSecurityOp](../models/listteamfirewallconfigsrulesetssecurityop.md)     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `type`                                                                                                         | [models.ListTeamFirewallConfigsRulesetsSecurityType](../models/listteamfirewallconfigsrulesetssecuritytype.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `value`                                                                                                        | *models.ListTeamFirewallConfigsRulesetsSecurityValue*                                                          | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |