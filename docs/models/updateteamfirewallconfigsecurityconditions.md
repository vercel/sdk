# UpdateTeamFirewallConfigSecurityConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigSecurityConditions } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigSecurityConditions = {
  op: "gte",
  type: "geo_city",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `key`                                                                                            | *string*                                                                                         | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `neg`                                                                                            | *boolean*                                                                                        | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `op`                                                                                             | [models.UpdateTeamFirewallConfigOp](../models/updateteamfirewallconfigop.md)                     | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `type`                                                                                           | [models.UpdateTeamFirewallConfigSecurityType](../models/updateteamfirewallconfigsecuritytype.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `value`                                                                                          | *models.UpdateTeamFirewallConfigValue*                                                           | :heavy_minus_sign:                                                                               | N/A                                                                                              |