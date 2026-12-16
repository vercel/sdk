# UpdateTeamFirewallConfigIps

## Example Usage

```typescript
import { UpdateTeamFirewallConfigIps } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigIps = {
  action: "deny",
  hostname: "alienated-cycle.biz",
  id: "<id>",
  ip: "12.74.69.157",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `action`                                                                             | [models.UpdateTeamFirewallConfigAction](../models/updateteamfirewallconfigaction.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `hostname`                                                                           | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `id`                                                                                 | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `ip`                                                                                 | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `notes`                                                                              | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |