# UpdateTeamFirewallConfigRequestBody18

Update a managed ruleset

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody18 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody18 = {
  action: "managedRules.update",
  id: "bot_protection",
  value: {
    active: false,
  },
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                   | *"managedRules.update"*                                                                                                                    | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `id`                                                                                                                                       | [models.UpdateTeamFirewallConfigRequestBodySecurityId](../models/updateteamfirewallconfigrequestbodysecurityid.md)                         | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `value`                                                                                                                                    | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest18Value](../models/updateteamfirewallconfigrequestbodysecurityrequest18value.md) | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |