# UpdateTeamFirewallConfigRequestBody19

Update a managed rule group

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBody19 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBody19 = {
  action: "managedRuleGroup.update",
  id: "vercel_ruleset",
  value: {
    "key": {
      active: false,
    },
  },
};
```

## Fields

| Field                                                                                                                                                      | Type                                                                                                                                                       | Required                                                                                                                                                   | Description                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                                   | *"managedRuleGroup.update"*                                                                                                                                | :heavy_check_mark:                                                                                                                                         | N/A                                                                                                                                                        |
| `id`                                                                                                                                                       | [models.UpdateTeamFirewallConfigRequestBodySecurityRequestId](../models/updateteamfirewallconfigrequestbodysecurityrequestid.md)                           | :heavy_check_mark:                                                                                                                                         | N/A                                                                                                                                                        |
| `value`                                                                                                                                                    | Record<string, [models.UpdateTeamFirewallConfigRequestBodySecurityRequest19Value](../models/updateteamfirewallconfigrequestbodysecurityrequest19value.md)> | :heavy_check_mark:                                                                                                                                         | N/A                                                                                                                                                        |