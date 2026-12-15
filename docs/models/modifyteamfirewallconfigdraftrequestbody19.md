# ModifyTeamFirewallConfigDraftRequestBody19

Update a managed rule group

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody19 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody19 = {
  action: "managedRuleGroup.update",
  id: "vercel_ruleset",
  value: {
    "key": {
      active: true,
    },
  },
};
```

## Fields

| Field                                                                                                                                                                | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                                             | *"managedRuleGroup.update"*                                                                                                                                          | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `id`                                                                                                                                                                 | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequestId](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequestid.md)                           | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |
| `value`                                                                                                                                                              | Record<string, [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest19Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest19value.md)> | :heavy_check_mark:                                                                                                                                                   | N/A                                                                                                                                                                  |