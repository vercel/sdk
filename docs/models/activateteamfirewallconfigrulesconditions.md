# ActivateTeamFirewallConfigRulesConditions

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRulesConditions } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRulesConditions = {
  op: "gte",
  type: "geo_continent",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `key`                                                                                          | *string*                                                                                       | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `neg`                                                                                          | *boolean*                                                                                      | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `op`                                                                                           | [models.ActivateTeamFirewallConfigRulesOp](../models/activateteamfirewallconfigrulesop.md)     | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `type`                                                                                         | [models.ActivateTeamFirewallConfigRulesType](../models/activateteamfirewallconfigrulestype.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `value`                                                                                        | *models.ActivateTeamFirewallConfigRulesValue*                                                  | :heavy_minus_sign:                                                                             | N/A                                                                                            |