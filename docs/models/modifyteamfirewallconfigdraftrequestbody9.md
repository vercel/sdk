# ModifyTeamFirewallConfigDraftRequestBody9

Add a custom rule

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody9 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody9 = {
  action: "rules.insert",
  value: {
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
  },
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                           | *"rules.insert"*                                                                                                                                   | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `id`                                                                                                                                               | *null*                                                                                                                                             | :heavy_minus_sign:                                                                                                                                 | N/A                                                                                                                                                |
| `value`                                                                                                                                            | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest9Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest9value.md) | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |