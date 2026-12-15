# ModifyTeamFirewallConfigDraftRequestBody1

Add a ruleset

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody1 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody1 = {
  action: "rulesets.insert",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [],
  },
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                           | *"rulesets.insert"*                                                                                                | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |
| `id`                                                                                                               | *null*                                                                                                             | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |
| `value`                                                                                                            | [models.ModifyTeamFirewallConfigDraftRequestBodyValue](../models/modifyteamfirewallconfigdraftrequestbodyvalue.md) | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |