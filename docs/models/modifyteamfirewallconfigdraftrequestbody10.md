# ModifyTeamFirewallConfigDraftRequestBody10

Update a custom rule

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody10 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody10 = {
  action: "rules.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [
      {
        conditions: [
          {
            type: "geo_as_number",
            op: "gt",
          },
        ],
      },
    ],
    action: {},
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                             | *"rules.update"*                                                                                                                                     | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `id`                                                                                                                                                 | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `value`                                                                                                                                              | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest10Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest10value.md) | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |