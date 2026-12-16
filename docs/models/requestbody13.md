# RequestBody13

Update a managed ruleset

## Example Usage

```typescript
import { RequestBody13 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody13 = {
  action: "managedRules.update",
  id: "traffic_sources",
  value: {
    active: false,
  },
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                           | *"managedRules.update"*                                                                                                            | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `id`                                                                                                                               | [models.RequestBodyId](../models/requestbodyid.md)                                                                                 | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | [models.UpdateFirewallConfigRequestBodySecurityRequest13Value](../models/updatefirewallconfigrequestbodysecurityrequest13value.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |