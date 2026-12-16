# ListTeamFirewallConfigsSecurityIps

## Example Usage

```typescript
import { ListTeamFirewallConfigsSecurityIps } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsSecurityIps = {
  action: "deny",
  hostname: "writhing-creator.name",
  id: "<id>",
  ip: "116.206.95.239",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `action`                                                                                           | [models.ListTeamFirewallConfigsSecurityAction](../models/listteamfirewallconfigssecurityaction.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `hostname`                                                                                         | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `id`                                                                                               | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `ip`                                                                                               | *string*                                                                                           | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `notes`                                                                                            | *string*                                                                                           | :heavy_minus_sign:                                                                                 | N/A                                                                                                |