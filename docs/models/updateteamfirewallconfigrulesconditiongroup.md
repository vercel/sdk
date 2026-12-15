# UpdateTeamFirewallConfigRulesConditionGroup

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesConditionGroup } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesConditionGroup = {
  conditions: [
    {
      op: "list",
      type: "protocol",
    },
  ],
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                             | [models.UpdateTeamFirewallConfigRulesConditions](../models/updateteamfirewallconfigrulesconditions.md)[] | :heavy_check_mark:                                                                                       | N/A                                                                                                      |