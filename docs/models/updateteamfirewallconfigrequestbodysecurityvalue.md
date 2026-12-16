# UpdateTeamFirewallConfigRequestBodySecurityValue

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityValue } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityValue = {
  name: "<value>",
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          type: "ip_address",
          op: "nex",
        },
      ],
    },
  ],
};
```

## Fields

| Field                                                                                                                                        | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                                       | *string*                                                                                                                                     | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `description`                                                                                                                                | *string*                                                                                                                                     | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |
| `active`                                                                                                                                     | *boolean*                                                                                                                                    | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `conditionGroup`                                                                                                                             | [models.UpdateTeamFirewallConfigRequestBodySecurityConditionGroup](../models/updateteamfirewallconfigrequestbodysecurityconditiongroup.md)[] | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `action`                                                                                                                                     | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest2Action](../models/updateteamfirewallconfigrequestbodysecurityrequest2action.md)   | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |
| `valid`                                                                                                                                      | *boolean*                                                                                                                                    | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |
| `validationErrors`                                                                                                                           | *models.UpdateTeamFirewallConfigRequestBodySecurityValidationErrors*                                                                         | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |