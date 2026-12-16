# GetTeamFirewallConfigProjectsIps

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsIps } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsIps = {
  action: "deny",
  hostname: "bright-vision.net",
  id: "<id>",
  ip: "151.68.71.193",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `action`                                                                                       | [models.GetTeamFirewallConfigProjectsAction](../models/getteamfirewallconfigprojectsaction.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `hostname`                                                                                     | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `id`                                                                                           | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `ip`                                                                                           | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `notes`                                                                                        | *string*                                                                                       | :heavy_minus_sign:                                                                             | N/A                                                                                            |