# ActivateTeamFirewallConfigRulesetsConditions

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRulesetsConditions } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRulesetsConditions = {
  op: "suf",
  type: "response_code",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `key`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `neg`                                                                                                | *boolean*                                                                                            | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `op`                                                                                                 | [models.ActivateTeamFirewallConfigRulesetsOp](../models/activateteamfirewallconfigrulesetsop.md)     | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `type`                                                                                               | [models.ActivateTeamFirewallConfigRulesetsType](../models/activateteamfirewallconfigrulesetstype.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `value`                                                                                              | *models.ActivateTeamFirewallConfigRulesetsValue*                                                     | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |