# UpdateTeamFirewallConfigRequestBodySecurityRequest15Value

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityRequest15Value } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityRequest15Value = {
  hostname: "fixed-airmail.name",
  ip: "203.230.194.82",
  action: "deny",
};
```

## Fields

| Field                                                                                                                                                  | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `hostname`                                                                                                                                             | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |
| `ip`                                                                                                                                                   | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |
| `notes`                                                                                                                                                | *string*                                                                                                                                               | :heavy_minus_sign:                                                                                                                                     | N/A                                                                                                                                                    |
| `action`                                                                                                                                               | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest15ValueAction](../models/updateteamfirewallconfigrequestbodysecurityrequest15valueaction.md) | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |