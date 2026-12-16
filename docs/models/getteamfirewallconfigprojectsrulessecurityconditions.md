# GetTeamFirewallConfigProjectsRulesSecurityConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesSecurityConditions } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesSecurityConditions = {
  op: "gt",
  type: "ja3_digest",
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                                | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `neg`                                                                                                                | *boolean*                                                                                                            | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `op`                                                                                                                 | [models.GetTeamFirewallConfigProjectsRulesSecurityOp](../models/getteamfirewallconfigprojectsrulessecurityop.md)     | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `type`                                                                                                               | [models.GetTeamFirewallConfigProjectsRulesSecurityType](../models/getteamfirewallconfigprojectsrulessecuritytype.md) | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |
| `value`                                                                                                              | *models.GetTeamFirewallConfigProjectsRulesSecurityValue*                                                             | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |