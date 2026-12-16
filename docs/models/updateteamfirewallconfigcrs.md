# UpdateTeamFirewallConfigCrs

## Example Usage

```typescript
import { UpdateTeamFirewallConfigCrs } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigCrs = {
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
    active: false,
  },
  ma: {
    action: "deny",
    active: true,
  },
  php: {
    action: "deny",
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
    action: "log",
    active: true,
  },
  sf: {
    action: "log",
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

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `gen`                                                                            | [models.UpdateTeamFirewallConfigGen](../models/updateteamfirewallconfiggen.md)   | :heavy_check_mark:                                                               | N/A                                                                              |
| `java`                                                                           | [models.UpdateTeamFirewallConfigJava](../models/updateteamfirewallconfigjava.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `lfi`                                                                            | [models.UpdateTeamFirewallConfigLfi](../models/updateteamfirewallconfiglfi.md)   | :heavy_check_mark:                                                               | N/A                                                                              |
| `ma`                                                                             | [models.UpdateTeamFirewallConfigMa](../models/updateteamfirewallconfigma.md)     | :heavy_check_mark:                                                               | N/A                                                                              |
| `php`                                                                            | [models.UpdateTeamFirewallConfigPhp](../models/updateteamfirewallconfigphp.md)   | :heavy_check_mark:                                                               | N/A                                                                              |
| `rce`                                                                            | [models.UpdateTeamFirewallConfigRce](../models/updateteamfirewallconfigrce.md)   | :heavy_check_mark:                                                               | N/A                                                                              |
| `rfi`                                                                            | [models.UpdateTeamFirewallConfigRfi](../models/updateteamfirewallconfigrfi.md)   | :heavy_check_mark:                                                               | N/A                                                                              |
| `sd`                                                                             | [models.UpdateTeamFirewallConfigSd](../models/updateteamfirewallconfigsd.md)     | :heavy_check_mark:                                                               | N/A                                                                              |
| `sf`                                                                             | [models.UpdateTeamFirewallConfigSf](../models/updateteamfirewallconfigsf.md)     | :heavy_check_mark:                                                               | N/A                                                                              |
| `sqli`                                                                           | [models.UpdateTeamFirewallConfigSqli](../models/updateteamfirewallconfigsqli.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `xss`                                                                            | [models.UpdateTeamFirewallConfigXss](../models/updateteamfirewallconfigxss.md)   | :heavy_check_mark:                                                               | N/A                                                                              |