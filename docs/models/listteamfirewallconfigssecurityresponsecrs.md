# ListTeamFirewallConfigsSecurityResponseCrs

## Example Usage

```typescript
import { ListTeamFirewallConfigsSecurityResponseCrs } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsSecurityResponseCrs = {
  gen: {
    action: "log",
    active: false,
  },
  java: {
    action: "deny",
    active: true,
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
    action: "deny",
    active: false,
  },
  rfi: {
    action: "deny",
    active: true,
  },
  sd: {
    action: "log",
    active: true,
  },
  sf: {
    action: "deny",
    active: true,
  },
  sqli: {
    action: "deny",
    active: false,
  },
  xss: {
    action: "deny",
    active: false,
  },
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `gen`                                                                                                          | [models.ListTeamFirewallConfigsSecurityResponseGen](../models/listteamfirewallconfigssecurityresponsegen.md)   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `java`                                                                                                         | [models.ListTeamFirewallConfigsSecurityResponseJava](../models/listteamfirewallconfigssecurityresponsejava.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `lfi`                                                                                                          | [models.ListTeamFirewallConfigsSecurityResponseLfi](../models/listteamfirewallconfigssecurityresponselfi.md)   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `ma`                                                                                                           | [models.ListTeamFirewallConfigsSecurityResponseMa](../models/listteamfirewallconfigssecurityresponsema.md)     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `php`                                                                                                          | [models.ListTeamFirewallConfigsSecurityResponsePhp](../models/listteamfirewallconfigssecurityresponsephp.md)   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `rce`                                                                                                          | [models.ListTeamFirewallConfigsSecurityResponseRce](../models/listteamfirewallconfigssecurityresponserce.md)   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `rfi`                                                                                                          | [models.ListTeamFirewallConfigsSecurityResponseRfi](../models/listteamfirewallconfigssecurityresponserfi.md)   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `sd`                                                                                                           | [models.ListTeamFirewallConfigsSecurityResponseSd](../models/listteamfirewallconfigssecurityresponsesd.md)     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `sf`                                                                                                           | [models.ListTeamFirewallConfigsSecurityResponseSf](../models/listteamfirewallconfigssecurityresponsesf.md)     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `sqli`                                                                                                         | [models.ListTeamFirewallConfigsSecurityResponseSqli](../models/listteamfirewallconfigssecurityresponsesqli.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `xss`                                                                                                          | [models.ListTeamFirewallConfigsSecurityResponseXss](../models/listteamfirewallconfigssecurityresponsexss.md)   | :heavy_check_mark:                                                                                             | N/A                                                                                                            |