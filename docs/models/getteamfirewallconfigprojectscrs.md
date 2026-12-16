# GetTeamFirewallConfigProjectsCrs

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsCrs } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsCrs = {
  gen: {
    action: "deny",
    active: true,
  },
  java: {
    action: "log",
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
    action: "log",
    active: true,
  },
  rce: {
    action: "log",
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
    action: "deny",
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

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `gen`                                                                                      | [models.GetTeamFirewallConfigProjectsGen](../models/getteamfirewallconfigprojectsgen.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `java`                                                                                     | [models.GetTeamFirewallConfigProjectsJava](../models/getteamfirewallconfigprojectsjava.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `lfi`                                                                                      | [models.GetTeamFirewallConfigProjectsLfi](../models/getteamfirewallconfigprojectslfi.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `ma`                                                                                       | [models.GetTeamFirewallConfigProjectsMa](../models/getteamfirewallconfigprojectsma.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `php`                                                                                      | [models.GetTeamFirewallConfigProjectsPhp](../models/getteamfirewallconfigprojectsphp.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `rce`                                                                                      | [models.GetTeamFirewallConfigProjectsRce](../models/getteamfirewallconfigprojectsrce.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `rfi`                                                                                      | [models.GetTeamFirewallConfigProjectsRfi](../models/getteamfirewallconfigprojectsrfi.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `sd`                                                                                       | [models.GetTeamFirewallConfigProjectsSd](../models/getteamfirewallconfigprojectssd.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `sf`                                                                                       | [models.GetTeamFirewallConfigProjectsSf](../models/getteamfirewallconfigprojectssf.md)     | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `sqli`                                                                                     | [models.GetTeamFirewallConfigProjectsSqli](../models/getteamfirewallconfigprojectssqli.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `xss`                                                                                      | [models.GetTeamFirewallConfigProjectsXss](../models/getteamfirewallconfigprojectsxss.md)   | :heavy_check_mark:                                                                         | N/A                                                                                        |