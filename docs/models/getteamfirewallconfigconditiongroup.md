# GetTeamFirewallConfigConditionGroup

## Example Usage

```typescript
import { GetTeamFirewallConfigConditionGroup } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigConditionGroup = {
  conditions: [
    {
      op: "lt",
      type: "protocol",
    },
  ],
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                             | [models.GetTeamFirewallConfigSecurityConditions](../models/getteamfirewallconfigsecurityconditions.md)[] | :heavy_check_mark:                                                                                       | N/A                                                                                                      |