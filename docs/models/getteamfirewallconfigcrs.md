# GetTeamFirewallConfigCrs

## Example Usage

```typescript
import { GetTeamFirewallConfigCrs } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigCrs = {
  gen: {
    action: "deny",
    active: false,
  },
  java: {
    action: "deny",
    active: true,
  },
  lfi: {
    action: "deny",
    active: true,
  },
  ma: {
    action: "log",
    active: true,
  },
  php: {
    action: "log",
    active: false,
  },
  rce: {
    action: "deny",
    active: true,
  },
  rfi: {
    action: "deny",
    active: false,
  },
  sd: {
    action: "deny",
    active: true,
  },
  sf: {
    action: "log",
    active: false,
  },
  sqli: {
    action: "deny",
    active: true,
  },
  xss: {
    action: "log",
    active: false,
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `gen`                                                                      | [models.GetTeamFirewallConfigGen](../models/getteamfirewallconfiggen.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `java`                                                                     | [models.GetTeamFirewallConfigJava](../models/getteamfirewallconfigjava.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `lfi`                                                                      | [models.GetTeamFirewallConfigLfi](../models/getteamfirewallconfiglfi.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `ma`                                                                       | [models.GetTeamFirewallConfigMa](../models/getteamfirewallconfigma.md)     | :heavy_check_mark:                                                         | N/A                                                                        |
| `php`                                                                      | [models.GetTeamFirewallConfigPhp](../models/getteamfirewallconfigphp.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `rce`                                                                      | [models.GetTeamFirewallConfigRce](../models/getteamfirewallconfigrce.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `rfi`                                                                      | [models.GetTeamFirewallConfigRfi](../models/getteamfirewallconfigrfi.md)   | :heavy_check_mark:                                                         | N/A                                                                        |
| `sd`                                                                       | [models.GetTeamFirewallConfigSd](../models/getteamfirewallconfigsd.md)     | :heavy_check_mark:                                                         | N/A                                                                        |
| `sf`                                                                       | [models.GetTeamFirewallConfigSf](../models/getteamfirewallconfigsf.md)     | :heavy_check_mark:                                                         | N/A                                                                        |
| `sqli`                                                                     | [models.GetTeamFirewallConfigSqli](../models/getteamfirewallconfigsqli.md) | :heavy_check_mark:                                                         | N/A                                                                        |
| `xss`                                                                      | [models.GetTeamFirewallConfigXss](../models/getteamfirewallconfigxss.md)   | :heavy_check_mark:                                                         | N/A                                                                        |