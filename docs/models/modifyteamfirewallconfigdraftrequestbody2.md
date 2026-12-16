# ModifyTeamFirewallConfigDraftRequestBody2

Update a ruleset

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody2 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody2 = {
  action: "rulesets.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [
      {
        conditions: [],
      },
    ],
  },
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                           | *"rulesets.update"*                                                                                                                | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityValue](../models/modifyteamfirewallconfigdraftrequestbodysecurityvalue.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |