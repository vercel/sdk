# ModifyTeamFirewallConfigDraftRequestBodyValue

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodyValue } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodyValue = {
  name: "<value>",
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          type: "route",
          op: "pre",
        },
      ],
    },
  ],
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                                               | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `description`                                                                                                                                        | *string*                                                                                                                                             | :heavy_minus_sign:                                                                                                                                   | N/A                                                                                                                                                  |
| `active`                                                                                                                                             | *boolean*                                                                                                                                            | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `conditionGroup`                                                                                                                                     | [models.ModifyTeamFirewallConfigDraftRequestBodyConditionGroup](../models/modifyteamfirewallconfigdraftrequestbodyconditiongroup.md)[]               | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `action`                                                                                                                                             | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest1Action](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest1action.md) | :heavy_minus_sign:                                                                                                                                   | N/A                                                                                                                                                  |
| `valid`                                                                                                                                              | *boolean*                                                                                                                                            | :heavy_minus_sign:                                                                                                                                   | N/A                                                                                                                                                  |
| `validationErrors`                                                                                                                                   | *models.ModifyTeamFirewallConfigDraftRequestBodyValidationErrors*                                                                                    | :heavy_minus_sign:                                                                                                                                   | N/A                                                                                                                                                  |