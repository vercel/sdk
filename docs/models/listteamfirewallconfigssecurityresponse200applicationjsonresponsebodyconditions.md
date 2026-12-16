# ListTeamFirewallConfigsSecurityResponse200ApplicationJSONResponseBodyConditions

## Example Usage

```typescript
import { ListTeamFirewallConfigsSecurityResponse200ApplicationJSONResponseBodyConditions } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value:
  ListTeamFirewallConfigsSecurityResponse200ApplicationJSONResponseBodyConditions =
    {
      op: "gt",
      type: "environment",
    };
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                                | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `neg`                                                                                                                | *boolean*                                                                                                            | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `op`                                                                                                                 | [models.ListTeamFirewallConfigsSecurityOp](../models/listteamfirewallconfigssecurityop.md)                           | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `type`                                                                                                               | [models.ListTeamFirewallConfigsSecurityResponse200Type](../models/listteamfirewallconfigssecurityresponse200type.md) | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `value`                                                                                                              | *models.ListTeamFirewallConfigsSecurityValue*                                                                        | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |