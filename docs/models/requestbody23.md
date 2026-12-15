# RequestBody23

Add a Bot ID route

## Example Usage

```typescript
import { RequestBody23 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody23 = {
  action: "botIdRoutes.insert",
  value: {
    path: "/bin",
    method: "*",
  },
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                           | *"botIdRoutes.insert"*                                                                                                             | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | *string*                                                                                                                           | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | [models.UpdateFirewallConfigRequestBodySecurityRequest23Value](../models/updatefirewallconfigrequestbodysecurityrequest23value.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |