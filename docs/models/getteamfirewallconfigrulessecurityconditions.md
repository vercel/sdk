# GetTeamFirewallConfigRulesSecurityConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesSecurityConditions } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesSecurityConditions = {
  op: "sub",
  type: "geo_city",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `key`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `neg`                                                                                                | *boolean*                                                                                            | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `op`                                                                                                 | [models.GetTeamFirewallConfigRulesSecurityOp](../models/getteamfirewallconfigrulessecurityop.md)     | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `type`                                                                                               | [models.GetTeamFirewallConfigRulesSecurityType](../models/getteamfirewallconfigrulessecuritytype.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `value`                                                                                              | *models.GetTeamFirewallConfigRulesSecurityValue*                                                     | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |