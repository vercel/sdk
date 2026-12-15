# UpdateTeamFirewallConfigRequestBody15

Add an IP Blocking rule

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody15 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody15 = {
  action: "ip.insert",
  value: {
    hostname: "petty-piglet.org",
    ip: "9.202.106.193",
    action: "bypass",
  },
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | *"ip.insert"*                                                                                                                              | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | *null*                                                                                                                                     | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `value`                                                                                                                                    | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest15Value](../models/updateteamfirewallconfigrequestbodysecurityrequest15value.md) | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |