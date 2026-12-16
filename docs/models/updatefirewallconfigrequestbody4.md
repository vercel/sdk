# UpdateFirewallConfigRequestBody4

Add a custom rule

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody4 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody4 = {
  action: "rules.insert",
  value: {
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
  },
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `action`                                                                                         | *"rules.insert"*                                                                                 | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `id`                                                                                             | *null*                                                                                           | :heavy_minus_sign:                                                                               | N/A                                                                                              |
| `value`                                                                                          | [models.UpdateFirewallConfigRequestBodyValue](../models/updatefirewallconfigrequestbodyvalue.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |