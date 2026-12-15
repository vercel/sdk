# GetTeamFirewallConfigProjectsRulesConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesConditions } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesConditions = {
  op: "re",
  type: "traffic_source",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `key`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `neg`                                                                                                | *boolean*                                                                                            | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `op`                                                                                                 | [models.GetTeamFirewallConfigProjectsRulesOp](../models/getteamfirewallconfigprojectsrulesop.md)     | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `type`                                                                                               | [models.GetTeamFirewallConfigProjectsRulesType](../models/getteamfirewallconfigprojectsrulestype.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `value`                                                                                              | *models.GetTeamFirewallConfigProjectsRulesValue*                                                     | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |