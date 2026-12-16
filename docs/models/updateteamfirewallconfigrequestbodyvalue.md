# UpdateTeamFirewallConfigRequestBodyValue

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodyValue } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodyValue = {
  name: "<value>",
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          type: "bot_protection",
          op: "list",
        },
      ],
    },
  ],
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`                                                                                                                                     | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `description`                                                                                                                              | *string*                                                                                                                                   | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `active`                                                                                                                                   | *boolean*                                                                                                                                  | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `conditionGroup`                                                                                                                           | [models.UpdateTeamFirewallConfigRequestBodyConditionGroup](../models/updateteamfirewallconfigrequestbodyconditiongroup.md)[]               | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `action`                                                                                                                                   | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest1Action](../models/updateteamfirewallconfigrequestbodysecurityrequest1action.md) | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `valid`                                                                                                                                    | *boolean*                                                                                                                                  | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `validationErrors`                                                                                                                         | *models.UpdateTeamFirewallConfigRequestBodyValidationErrors*                                                                               | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |