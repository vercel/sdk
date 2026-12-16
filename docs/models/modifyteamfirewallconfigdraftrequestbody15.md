# ModifyTeamFirewallConfigDraftRequestBody15

Add an IP Blocking rule

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody15 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody15 = {
  action: "ip.insert",
  value: {
    hostname: "surprised-labourer.info",
    ip: "153.53.136.247",
    action: "bypass",
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                             | *"ip.insert"*                                                                                                                                        | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `id`                                                                                                                                                 | *null*                                                                                                                                               | :heavy_minus_sign:                                                                                                                                   | N/A                                                                                                                                                  |
| `value`                                                                                                                                              | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest15Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest15value.md) | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |