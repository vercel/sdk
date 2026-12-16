# ListTeamFirewallConfigsRulesetsSecurityResponseConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesetsSecurityResponseConditions } from "@vercel/sdk/models/listteamfirewallconfigsresponsebody.js";

let value: ListTeamFirewallConfigsRulesetsSecurityResponseConditions = {
  op: "sub",
  type: "traffic_source",
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `key`                                                                                                                          | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `neg`                                                                                                                          | *boolean*                                                                                                                      | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |
| `op`                                                                                                                           | [models.ListTeamFirewallConfigsRulesetsSecurityResponseOp](../models/listteamfirewallconfigsrulesetssecurityresponseop.md)     | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `type`                                                                                                                         | [models.ListTeamFirewallConfigsRulesetsSecurityResponseType](../models/listteamfirewallconfigsrulesetssecurityresponsetype.md) | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `value`                                                                                                                        | *models.ListTeamFirewallConfigsRulesetsSecurityResponseValue*                                                                  | :heavy_minus_sign:                                                                                                             | N/A                                                                                                                            |