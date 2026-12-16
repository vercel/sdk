# UpdateFirewallConfigRequestBodyValue

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBodyValue } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBodyValue = {
  name: "<value>",
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          type: "ip_address",
          op: "re",
        },
      ],
    },
  ],
  action: {},
};
```

## Fields

| Field                                                                                                                                        | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                                       | *string*                                                                                                                                     | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `description`                                                                                                                                | *string*                                                                                                                                     | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |
| `active`                                                                                                                                     | *boolean*                                                                                                                                    | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `conditionGroup`                                                                                                                             | [models.RequestBodyConditionGroup](../models/requestbodyconditiongroup.md)[]                                                                 | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `action`                                                                                                                                     | [models.UpdateFirewallConfigRequestBodySecurityRequest4ValueAction](../models/updatefirewallconfigrequestbodysecurityrequest4valueaction.md) | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `valid`                                                                                                                                      | *boolean*                                                                                                                                    | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |
| `validationErrors`                                                                                                                           | *models.RequestBodyValidationErrors*                                                                                                         | :heavy_minus_sign:                                                                                                                           | N/A                                                                                                                                          |