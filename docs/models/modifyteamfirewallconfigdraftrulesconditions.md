# ModifyTeamFirewallConfigDraftRulesConditions

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRulesConditions } from "@vercel/sdk/models/modifyteamfirewallconfigdraftresponsebody.js";

let value: ModifyTeamFirewallConfigDraftRulesConditions = {
  op: "re",
  type: "domain_environment",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `key`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `neg`                                                                                                | *boolean*                                                                                            | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `op`                                                                                                 | [models.ModifyTeamFirewallConfigDraftRulesOp](../models/modifyteamfirewallconfigdraftrulesop.md)     | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `type`                                                                                               | [models.ModifyTeamFirewallConfigDraftRulesType](../models/modifyteamfirewallconfigdraftrulestype.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `value`                                                                                              | *models.ModifyTeamFirewallConfigDraftRulesValue*                                                     | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |