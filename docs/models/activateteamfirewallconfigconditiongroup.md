# ActivateTeamFirewallConfigConditionGroup

## Example Usage

```typescript
import { ActivateTeamFirewallConfigConditionGroup } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigConditionGroup = {
  conditions: [
    {
      op: "suf",
      type: "geo_country",
    },
  ],
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                       | [models.ActivateTeamFirewallConfigSecurityConditions](../models/activateteamfirewallconfigsecurityconditions.md)[] | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |