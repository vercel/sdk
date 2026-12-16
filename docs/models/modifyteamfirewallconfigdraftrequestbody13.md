# ModifyTeamFirewallConfigDraftRequestBody13

Enable a managed rule

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody13 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody13 = {
  action: "crs.update",
  id: "sd",
  value: {
    active: true,
    action: "deny",
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                             | *"crs.update"*                                                                                                                                       | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `id`                                                                                                                                                 | [models.ModifyTeamFirewallConfigDraftRequestBodyId](../models/modifyteamfirewallconfigdraftrequestbodyid.md)                                         | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `value`                                                                                                                                              | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest13Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest13value.md) | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |