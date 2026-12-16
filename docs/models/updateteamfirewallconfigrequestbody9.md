# UpdateTeamFirewallConfigRequestBody9

Add a custom rule

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody9 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody9 = {
  action: "rules.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
    action: {},
  },
};
```

## Fields

| Field                                                                                                                                    | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                 | *"rules.insert"*                                                                                                                         | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |
| `id`                                                                                                                                     | *null*                                                                                                                                   | :heavy_minus_sign:                                                                                                                       | N/A                                                                                                                                      |
| `value`                                                                                                                                  | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest9Value](../models/updateteamfirewallconfigrequestbodysecurityrequest9value.md) | :heavy_check_mark:                                                                                                                       | N/A                                                                                                                                      |