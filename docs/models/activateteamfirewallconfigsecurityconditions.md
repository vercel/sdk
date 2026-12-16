# ActivateTeamFirewallConfigSecurityConditions

## Example Usage

```typescript
import { ActivateTeamFirewallConfigSecurityConditions } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigSecurityConditions = {
  op: "nex",
  type: "ruleset",
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `key`                                                                                                | *string*                                                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `neg`                                                                                                | *boolean*                                                                                            | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |
| `op`                                                                                                 | [models.ActivateTeamFirewallConfigOp](../models/activateteamfirewallconfigop.md)                     | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `type`                                                                                               | [models.ActivateTeamFirewallConfigSecurityType](../models/activateteamfirewallconfigsecuritytype.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |
| `value`                                                                                              | *models.ActivateTeamFirewallConfigValue*                                                             | :heavy_minus_sign:                                                                                   | N/A                                                                                                  |