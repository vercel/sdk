# ModifyTeamFirewallConfigDraftConditionGroup

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftConditionGroup } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftConditionGroup = {
  conditions: [
    {
      op: "nex",
      type: "header",
    },
  ],
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                             | [models.ModifyTeamFirewallConfigDraftSecurityConditions](../models/modifyteamfirewallconfigdraftsecurityconditions.md)[] | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |