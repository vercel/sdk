# UpdateTeamFirewallConfigRequestBody13

Enable a managed rule

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody13 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody13 = {
  action: "crs.update",
  id: "ma",
  value: {
    active: false,
    action: "deny",
  },
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | *"crs.update"*                                                                                                                             | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | [models.UpdateTeamFirewallConfigRequestBodyId](../models/updateteamfirewallconfigrequestbodyid.md)                                         | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `value`                                                                                                                                    | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest13Value](../models/updateteamfirewallconfigrequestbodysecurityrequest13value.md) | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |