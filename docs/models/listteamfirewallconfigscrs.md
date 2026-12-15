# ListTeamFirewallConfigsCrs

## Example Usage

```typescript
import { ListTeamFirewallConfigsCrs } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsCrs = {
  gen: {
    action: "log",
    active: true,
  },
  java: {
    action: "log",
    active: false,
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
    active: true,
  },
  rfi: {
    action: "log",
    active: false,
  },
  sd: {
    action: "deny",
    active: false,
  },
  sf: {
    action: "log",
    active: false,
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

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `gen`                                                                          | [models.ListTeamFirewallConfigsGen](../models/listteamfirewallconfigsgen.md)   | :heavy_check_mark:                                                             | N/A                                                                            |
| `java`                                                                         | [models.ListTeamFirewallConfigsJava](../models/listteamfirewallconfigsjava.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `lfi`                                                                          | [models.ListTeamFirewallConfigsLfi](../models/listteamfirewallconfigslfi.md)   | :heavy_check_mark:                                                             | N/A                                                                            |
| `ma`                                                                           | [models.ListTeamFirewallConfigsMa](../models/listteamfirewallconfigsma.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `php`                                                                          | [models.ListTeamFirewallConfigsPhp](../models/listteamfirewallconfigsphp.md)   | :heavy_check_mark:                                                             | N/A                                                                            |
| `rce`                                                                          | [models.ListTeamFirewallConfigsRce](../models/listteamfirewallconfigsrce.md)   | :heavy_check_mark:                                                             | N/A                                                                            |
| `rfi`                                                                          | [models.ListTeamFirewallConfigsRfi](../models/listteamfirewallconfigsrfi.md)   | :heavy_check_mark:                                                             | N/A                                                                            |
| `sd`                                                                           | [models.ListTeamFirewallConfigsSd](../models/listteamfirewallconfigssd.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `sf`                                                                           | [models.ListTeamFirewallConfigsSf](../models/listteamfirewallconfigssf.md)     | :heavy_check_mark:                                                             | N/A                                                                            |
| `sqli`                                                                         | [models.ListTeamFirewallConfigsSqli](../models/listteamfirewallconfigssqli.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `xss`                                                                          | [models.ListTeamFirewallConfigsXss](../models/listteamfirewallconfigsxss.md)   | :heavy_check_mark:                                                             | N/A                                                                            |