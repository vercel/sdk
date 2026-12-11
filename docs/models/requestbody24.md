# RequestBody24

Update a Bot ID route

## Example Usage

```typescript
import { RequestBody24 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody24 = {
  action: "<value>",
  id: "<id>",
  value: {
    path: "/sys",
    method: "PUT",
  },
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                           | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | [models.UpdateFirewallConfigRequestBodySecurityRequest24Value](../models/updatefirewallconfigrequestbodysecurityrequest24value.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |