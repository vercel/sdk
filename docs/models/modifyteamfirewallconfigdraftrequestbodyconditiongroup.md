# ModifyTeamFirewallConfigDraftRequestBodyConditionGroup

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodyConditionGroup } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodyConditionGroup = {
  conditions: [
    {
      type: "route",
      op: "pre",
    },
  ],
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                                   | [models.ModifyTeamFirewallConfigDraftRequestBodyConditions](../models/modifyteamfirewallconfigdraftrequestbodyconditions.md)[] | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |