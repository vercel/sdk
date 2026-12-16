# ActivateTeamFirewallConfigRulesSecurityConditions

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRulesSecurityConditions } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRulesSecurityConditions = {
  op: "neq",
  type: "geo_continent",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                          | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `neg`                                                                                                          | *boolean*                                                                                                      | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |
| `op`                                                                                                           | [models.ActivateTeamFirewallConfigRulesSecurityOp](../models/activateteamfirewallconfigrulessecurityop.md)     | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `type`                                                                                                         | [models.ActivateTeamFirewallConfigRulesSecurityType](../models/activateteamfirewallconfigrulessecuritytype.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `value`                                                                                                        | *models.ActivateTeamFirewallConfigRulesSecurityValue*                                                          | :heavy_minus_sign:                                                                                             | N/A                                                                                                            |