# ListTeamFirewallConfigsSecurityCrs

## Example Usage

```typescript
import { ListTeamFirewallConfigsSecurityCrs } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsSecurityCrs = {
  gen: {
    action: "deny",
    active: true,
  },
  java: {
    action: "deny",
    active: true,
  },
  lfi: {
    action: "deny",
    active: false,
  },
  ma: {
    action: "log",
    active: true,
  },
  php: {
    action: "deny",
    active: false,
  },
  rce: {
    action: "log",
    active: true,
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
    action: "deny",
    active: true,
  },
  sqli: {
    action: "log",
    active: false,
  },
  xss: {
    action: "log",
    active: true,
  },
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `gen`                                                                                          | [models.ListTeamFirewallConfigsSecurityGen](../models/listteamfirewallconfigssecuritygen.md)   | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `java`                                                                                         | [models.ListTeamFirewallConfigsSecurityJava](../models/listteamfirewallconfigssecurityjava.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `lfi`                                                                                          | [models.ListTeamFirewallConfigsSecurityLfi](../models/listteamfirewallconfigssecuritylfi.md)   | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `ma`                                                                                           | [models.ListTeamFirewallConfigsSecurityMa](../models/listteamfirewallconfigssecurityma.md)     | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `php`                                                                                          | [models.ListTeamFirewallConfigsSecurityPhp](../models/listteamfirewallconfigssecurityphp.md)   | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `rce`                                                                                          | [models.ListTeamFirewallConfigsSecurityRce](../models/listteamfirewallconfigssecurityrce.md)   | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `rfi`                                                                                          | [models.ListTeamFirewallConfigsSecurityRfi](../models/listteamfirewallconfigssecurityrfi.md)   | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `sd`                                                                                           | [models.ListTeamFirewallConfigsSecuritySd](../models/listteamfirewallconfigssecuritysd.md)     | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `sf`                                                                                           | [models.ListTeamFirewallConfigsSecuritySf](../models/listteamfirewallconfigssecuritysf.md)     | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `sqli`                                                                                         | [models.ListTeamFirewallConfigsSecuritySqli](../models/listteamfirewallconfigssecuritysqli.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `xss`                                                                                          | [models.ListTeamFirewallConfigsSecurityXss](../models/listteamfirewallconfigssecurityxss.md)   | :heavy_check_mark:                                                                             | N/A                                                                                            |