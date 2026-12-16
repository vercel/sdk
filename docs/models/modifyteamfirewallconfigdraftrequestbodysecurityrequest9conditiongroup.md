# ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9ConditionGroup

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9ConditionGroup } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value:
  ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9ConditionGroup = {
    conditions: [
      {
        type: "raw_path",
        op: "ex",
      },
    ],
  };
```

## Fields

| Field                                                                                                                                                          | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                                   | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9Conditions](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest9conditions.md)[] | :heavy_check_mark:                                                                                                                                             | N/A                                                                                                                                                            |