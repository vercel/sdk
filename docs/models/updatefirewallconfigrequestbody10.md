# UpdateFirewallConfigRequestBody10

Add an IP Blocking rule

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody10 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody10 = {
  action: "ip.insert",
  value: {
    hostname: "second-formation.biz",
    ip: "2443:b13f:c4f6:aff3:13bd:a709:3cac:a6ae",
    action: "deny",
  },
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                           | *"ip.insert"*                                                                                                                      | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | *null*                                                                                                                             | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | [models.UpdateFirewallConfigRequestBodySecurityRequest10Value](../models/updatefirewallconfigrequestbodysecurityrequest10value.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |