# UpdateTeamFirewallConfigRulesSecurityConditionGroup

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesSecurityConditionGroup } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesSecurityConditionGroup = {
  conditions: [
    {
      op: "nex",
      type: "geo_continent",
    },
  ],
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                             | [models.UpdateTeamFirewallConfigRulesSecurityConditions](../models/updateteamfirewallconfigrulessecurityconditions.md)[] | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |