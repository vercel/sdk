# ActivateTeamFirewallConfigCrs

## Example Usage

```typescript
import { ActivateTeamFirewallConfigCrs } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigCrs = {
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
    action: "deny",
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
    action: "log",
    active: false,
  },
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `gen`                                                                                | [models.ActivateTeamFirewallConfigGen](../models/activateteamfirewallconfiggen.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `java`                                                                               | [models.ActivateTeamFirewallConfigJava](../models/activateteamfirewallconfigjava.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `lfi`                                                                                | [models.ActivateTeamFirewallConfigLfi](../models/activateteamfirewallconfiglfi.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `ma`                                                                                 | [models.ActivateTeamFirewallConfigMa](../models/activateteamfirewallconfigma.md)     | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `php`                                                                                | [models.ActivateTeamFirewallConfigPhp](../models/activateteamfirewallconfigphp.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `rce`                                                                                | [models.ActivateTeamFirewallConfigRce](../models/activateteamfirewallconfigrce.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `rfi`                                                                                | [models.ActivateTeamFirewallConfigRfi](../models/activateteamfirewallconfigrfi.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `sd`                                                                                 | [models.ActivateTeamFirewallConfigSd](../models/activateteamfirewallconfigsd.md)     | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `sf`                                                                                 | [models.ActivateTeamFirewallConfigSf](../models/activateteamfirewallconfigsf.md)     | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `sqli`                                                                               | [models.ActivateTeamFirewallConfigSqli](../models/activateteamfirewallconfigsqli.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `xss`                                                                                | [models.ActivateTeamFirewallConfigXss](../models/activateteamfirewallconfigxss.md)   | :heavy_check_mark:                                                                   | N/A                                                                                  |