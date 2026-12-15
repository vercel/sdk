# ModifyTeamFirewallConfigDraftRequestBodySecurityRequestConditionGroup

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodySecurityRequestConditionGroup } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value:
  ModifyTeamFirewallConfigDraftRequestBodySecurityRequestConditionGroup = {
    conditions: [
      {
        type: "ja4_digest",
        op: "neq",
      },
    ],
  };
```

## Fields

| Field                                                                                                                                                        | Type                                                                                                                                                         | Required                                                                                                                                                     | Description                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                                                                 | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequestConditions](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequestconditions.md)[] | :heavy_check_mark:                                                                                                                                           | N/A                                                                                                                                                          |