# RequestBody14

Update a managed rule group

## Example Usage

```typescript
import { RequestBody14 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody14 = {
  action: "managedRuleGroup.update",
  id: "bot_protection",
  value: {
    "key": {
      active: false,
    },
  },
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                           | *"managedRuleGroup.update"*                                                                                                                        | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `id`                                                                                                                                               | [models.UpdateFirewallConfigRequestBodyId](../models/updatefirewallconfigrequestbodyid.md)                                                         | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `value`                                                                                                                                            | Record<string, [models.UpdateFirewallConfigRequestBodySecurityRequest14Value](../models/updatefirewallconfigrequestbodysecurityrequest14value.md)> | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |