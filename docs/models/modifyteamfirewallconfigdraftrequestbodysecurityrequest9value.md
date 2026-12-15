# ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9Value

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9Value } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9Value = {
  name: "<value>",
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          type: "raw_path",
          op: "ex",
        },
      ],
    },
  ],
  action: {},
};
```

## Fields

| Field                                                                                                                                                                  | Type                                                                                                                                                                   | Required                                                                                                                                                               | Description                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                                                                 | *string*                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `description`                                                                                                                                                          | *string*                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `active`                                                                                                                                                               | *boolean*                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `conditionGroup`                                                                                                                                                       | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9ConditionGroup](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest9conditiongroup.md)[] | :heavy_check_mark:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `action`                                                                                                                                                               | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9ValueAction](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest9valueaction.md)         | :heavy_check_mark:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `valid`                                                                                                                                                                | *boolean*                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                     | N/A                                                                                                                                                                    |
| `validationErrors`                                                                                                                                                     | *models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9ValidationErrors*                                                                                      | :heavy_minus_sign:                                                                                                                                                     | N/A                                                                                                                                                                    |