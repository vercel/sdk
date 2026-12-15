# ModifyTeamFirewallConfigDraftRequestBodySecurityRequestValue

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodySecurityRequestValue } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodySecurityRequestValue = {
  name: "<value>",
  active: false,
  conditionGroup: [
    {
      conditions: [
        {
          type: "ja4_digest",
          op: "neq",
        },
      ],
    },
  ],
};
```

## Fields

| Field                                                                                                                                                                | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                                                               | *string*                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `description`                                                                                                                                                        | *string*                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `active`                                                                                                                                                             | *boolean*                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `conditionGroup`                                                                                                                                                     | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequestConditionGroup](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequestconditiongroup.md)[] | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `valid`                                                                                                                                                              | *boolean*                                                                                                                                                            | :heavy_minus_sign:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `validationErrors`                                                                                                                                                   | *models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequestValidationErrors*                                                                                     | :heavy_minus_sign:                                                                                                                                                   | N/A                                                                                                                                                                  |