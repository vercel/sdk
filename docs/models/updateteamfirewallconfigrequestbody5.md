# UpdateTeamFirewallConfigRequestBody5

Add a named condition

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody5 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody5 = {
  action: "conditions.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [
      {
        conditions: [],
      },
    ],
  },
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                               | *"conditions.insert"*                                                                                                                  | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `id`                                                                                                                                   | *null*                                                                                                                                 | :heavy_minus_sign:                                                                                                                     | N/A                                                                                                                                    |
| `value`                                                                                                                                | [models.UpdateTeamFirewallConfigRequestBodySecurityRequestValue](../models/updateteamfirewallconfigrequestbodysecurityrequestvalue.md) | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |