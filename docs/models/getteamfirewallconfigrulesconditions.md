# GetTeamFirewallConfigRulesConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigRulesConditions } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigRulesConditions = {
  op: "suf",
  type: "query",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `key`                                                                                | *string*                                                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `neg`                                                                                | *boolean*                                                                            | :heavy_minus_sign:                                                                   | N/A                                                                                  |
| `op`                                                                                 | [models.GetTeamFirewallConfigRulesOp](../models/getteamfirewallconfigrulesop.md)     | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `type`                                                                               | [models.GetTeamFirewallConfigRulesType](../models/getteamfirewallconfigrulestype.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `value`                                                                              | *models.GetTeamFirewallConfigRulesValue*                                             | :heavy_minus_sign:                                                                   | N/A                                                                                  |