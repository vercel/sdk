# GetTeamFirewallConfigIps

## Example Usage

```typescript
import { GetTeamFirewallConfigIps } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigIps = {
  action: "bypass",
  hostname: "minty-joy.org",
  id: "<id>",
  ip: "645c:db78:b4c7:9d67:be28:ec5c:00c5:e80e",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `action`                                                                       | [models.GetTeamFirewallConfigAction](../models/getteamfirewallconfigaction.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `hostname`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `id`                                                                           | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `ip`                                                                           | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |
| `notes`                                                                        | *string*                                                                       | :heavy_minus_sign:                                                             | N/A                                                                            |