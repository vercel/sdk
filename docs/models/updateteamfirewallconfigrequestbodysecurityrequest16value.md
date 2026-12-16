# UpdateTeamFirewallConfigRequestBodySecurityRequest16Value

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityRequest16Value } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityRequest16Value = {
  hostname: "untrue-sanity.com",
  ip: "d9af:cfcc:5f84:55ca:4e56:ca6a:286d:c6fb",
  action: "log",
};
```

## Fields

| Field                                                                                                                                                  | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `hostname`                                                                                                                                             | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |
| `ip`                                                                                                                                                   | *string*                                                                                                                                               | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |
| `notes`                                                                                                                                                | *string*                                                                                                                                               | :heavy_minus_sign:                                                                                                                                     | N/A                                                                                                                                                    |
| `action`                                                                                                                                               | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest16ValueAction](../models/updateteamfirewallconfigrequestbodysecurityrequest16valueaction.md) | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |