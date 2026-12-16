# UpdateFirewallConfigRequestBody8

Enable a managed rule

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody8 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody8 = {
  action: "crs.update",
  id: "gen",
  value: {
    active: false,
    action: "log",
  },
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                       | *"crs.update"*                                                                                                                 | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `id`                                                                                                                           | [models.Id](../models/id.md)                                                                                                   | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `value`                                                                                                                        | [models.UpdateFirewallConfigRequestBodySecurityRequestValue](../models/updatefirewallconfigrequestbodysecurityrequestvalue.md) | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |