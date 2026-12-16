# ModifyTeamFirewallConfigDraftRequestBody16

Update an IP Blocking rule

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody16 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody16 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "growing-pneumonia.com",
    ip: "cf0b:caea:1acb:23f6:43db:ef13:fc3c:eea8",
    action: "log",
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                             | *"ip.update"*                                                                                                                                        | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `id`                                                                                                                                                 | *string*                                                                                                                                             | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |
| `value`                                                                                                                                              | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest16Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest16value.md) | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |