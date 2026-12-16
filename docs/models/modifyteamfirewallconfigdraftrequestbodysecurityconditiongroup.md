# ModifyTeamFirewallConfigDraftRequestBodySecurityConditionGroup

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodySecurityConditionGroup } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodySecurityConditionGroup = {
  conditions: [
    {
      type: "region",
      op: "list",
    },
  ],
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                   | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityConditions](../models/modifyteamfirewallconfigdraftrequestbodysecurityconditions.md)[] | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |