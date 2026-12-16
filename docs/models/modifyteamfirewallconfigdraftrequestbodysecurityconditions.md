# ModifyTeamFirewallConfigDraftRequestBodySecurityConditions

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodySecurityConditions } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodySecurityConditions = {
  type: "geo_country_region",
  op: "lte",
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                                           | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityType](../models/modifyteamfirewallconfigdraftrequestbodysecuritytype.md) | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `op`                                                                                                                             | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityOp](../models/modifyteamfirewallconfigdraftrequestbodysecurityop.md)     | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |
| `neg`                                                                                                                            | *boolean*                                                                                                                        | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |
| `key`                                                                                                                            | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |
| `value`                                                                                                                          | *models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest2Value*                                                           | :heavy_minus_sign:                                                                                                               | N/A                                                                                                                              |