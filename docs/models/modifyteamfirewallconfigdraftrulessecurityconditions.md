# ModifyTeamFirewallConfigDraftRulesSecurityConditions

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRulesSecurityConditions } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRulesSecurityConditions = {
  op: "inc",
  type: "geo_city",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                                | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `neg`                                                                                                                | *boolean*                                                                                                            | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `op`                                                                                                                 | [models.ModifyTeamFirewallConfigDraftRulesSecurityOp](../models/modifyteamfirewallconfigdraftrulessecurityop.md)     | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `type`                                                                                                               | [models.ModifyTeamFirewallConfigDraftRulesSecurityType](../models/modifyteamfirewallconfigdraftrulessecuritytype.md) | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `value`                                                                                                              | *models.ModifyTeamFirewallConfigDraftRulesSecurityValue*                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |