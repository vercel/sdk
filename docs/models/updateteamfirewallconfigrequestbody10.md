# UpdateTeamFirewallConfigRequestBody10

Update a custom rule

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody10 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody10 = {
  action: "rules.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
    action: {},
  },
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | *"rules.update"*                                                                                                                           | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `value`                                                                                                                                    | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest10Value](../models/updateteamfirewallconfigrequestbodysecurityrequest10value.md) | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |