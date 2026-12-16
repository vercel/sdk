# ModifyTeamFirewallConfigDraftCrs

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftCrs } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftCrs = {
  gen: {
    action: "deny",
    active: true,
  },
  java: {
    action: "log",
    active: false,
  },
  lfi: {
    action: "log",
    active: true,
  },
  ma: {
    action: "deny",
    active: false,
  },
  php: {
    action: "log",
    active: false,
  },
  rce: {
    action: "log",
    active: false,
  },
  rfi: {
    action: "log",
    active: true,
  },
  sd: {
    action: "log",
    active: false,
  },
  sf: {
    action: "log",
    active: false,
  },
  sqli: {
    action: "log",
    active: true,
  },
  xss: {
    action: "log",
    active: true,
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `gen`                                                                                      | [models.ModifyTeamFirewallConfigDraftGen](../models/modifyteamfirewallconfigdraftgen.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `java`                                                                                     | [models.ModifyTeamFirewallConfigDraftJava](../models/modifyteamfirewallconfigdraftjava.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `lfi`                                                                                      | [models.ModifyTeamFirewallConfigDraftLfi](../models/modifyteamfirewallconfigdraftlfi.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `ma`                                                                                       | [models.ModifyTeamFirewallConfigDraftMa](../models/modifyteamfirewallconfigdraftma.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `php`                                                                                      | [models.ModifyTeamFirewallConfigDraftPhp](../models/modifyteamfirewallconfigdraftphp.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `rce`                                                                                      | [models.ModifyTeamFirewallConfigDraftRce](../models/modifyteamfirewallconfigdraftrce.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `rfi`                                                                                      | [models.ModifyTeamFirewallConfigDraftRfi](../models/modifyteamfirewallconfigdraftrfi.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `sd`                                                                                       | [models.ModifyTeamFirewallConfigDraftSd](../models/modifyteamfirewallconfigdraftsd.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `sf`                                                                                       | [models.ModifyTeamFirewallConfigDraftSf](../models/modifyteamfirewallconfigdraftsf.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `sqli`                                                                                     | [models.ModifyTeamFirewallConfigDraftSqli](../models/modifyteamfirewallconfigdraftsqli.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `xss`                                                                                      | [models.ModifyTeamFirewallConfigDraftXss](../models/modifyteamfirewallconfigdraftxss.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |