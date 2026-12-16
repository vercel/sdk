# RequestBody19

Update a managed rule group

## Example Usage

```typescript
import { RequestBody19 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: RequestBody19 = {
  action: "managedRuleGroup.update",
  id: "owasp",
  value: {},
};
```

## Fields

| Field                                                                                                                                                      | Type                                                                                                                                                       | Required                                                                                                                                                   | Description                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                                   | *"managedRuleGroup.update"*                                                                                                                                | :heavy_check_mark:                                                                                                                                         | N/A                                                                                                                                                        |
| `id`                                                                                                                                                       | [models.UpdateTeamFirewallConfigRequestBodySecurityRequestId](../models/updateteamfirewallconfigrequestbodysecurityrequestid.md)                           | :heavy_check_mark:                                                                                                                                         | N/A                                                                                                                                                        |
| `value`                                                                                                                                                    | Record<string, [models.UpdateTeamFirewallConfigRequestBodySecurityRequest19Value](../models/updateteamfirewallconfigrequestbodysecurityrequest19value.md)> | :heavy_check_mark:                                                                                                                                         | N/A                                                                                                                                                        |