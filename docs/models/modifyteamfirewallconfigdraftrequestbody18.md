# ModifyTeamFirewallConfigDraftRequestBody18

Update a managed ruleset

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody18 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody18 = {
  action: "managedRules.update",
  id: "owasp",
  value: {
    active: true,
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                             | *"managedRules.update"*                                                                                                                              | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `id`                                                                                                                                                 | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityId](../models/modifyteamfirewallconfigdraftrequestbodysecurityid.md)                         | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `value`                                                                                                                                              | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest18Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest18value.md) | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |