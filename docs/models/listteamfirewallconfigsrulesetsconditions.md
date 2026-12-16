# ListTeamFirewallConfigsRulesetsConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesetsConditions } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRulesetsConditions = {
  op: "inc",
  type: "server_action",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `key`                                                                                          | *string*                                                                                       | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `neg`                                                                                          | *boolean*                                                                                      | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `op`                                                                                           | [models.ListTeamFirewallConfigsRulesetsOp](../models/listteamfirewallconfigsrulesetsop.md)     | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `type`                                                                                         | [models.ListTeamFirewallConfigsRulesetsType](../models/listteamfirewallconfigsrulesetstype.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `value`                                                                                        | *models.ListTeamFirewallConfigsRulesetsValue*                                                  | :heavy_minus_sign:                                                                             | N/A                                                                                            |