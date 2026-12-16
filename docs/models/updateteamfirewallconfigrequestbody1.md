# UpdateTeamFirewallConfigRequestBody1

Add a ruleset

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody1 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody1 = {
  action: "rulesets.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                 | *"rulesets.insert"*                                                                                      | :heavy_check_mark:                                                                                       | N/A                                                                                                      |
| `id`                                                                                                     | *null*                                                                                                   | :heavy_minus_sign:                                                                                       | N/A                                                                                                      |
| `value`                                                                                                  | [models.UpdateTeamFirewallConfigRequestBodyValue](../models/updateteamfirewallconfigrequestbodyvalue.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |