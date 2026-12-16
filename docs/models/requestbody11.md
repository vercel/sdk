# RequestBody11

Update an IP Blocking rule

## Example Usage

```typescript
import { RequestBody11 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody11 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "unkempt-following.biz",
    ip: "138.174.97.13",
    action: "challenge",
  },
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                           | *"ip.update"*                                                                                                                      | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | [models.UpdateFirewallConfigRequestBodySecurityRequest11Value](../models/updatefirewallconfigrequestbodysecurityrequest11value.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |