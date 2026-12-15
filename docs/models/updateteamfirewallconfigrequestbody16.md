# UpdateTeamFirewallConfigRequestBody16

Update an IP Blocking rule

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody16 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody16 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "flickering-footrest.name",
    ip: "8bf8:dc6c:b668:ba38:78ba:8fd3:e311:8e1a",
    action: "log",
  },
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | *"ip.update"*                                                                                                                              | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `value`                                                                                                                                    | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest16Value](../models/updateteamfirewallconfigrequestbodysecurityrequest16value.md) | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |