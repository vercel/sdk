# GetTeamFirewallConfigProjectsRulesSecurityConditionGroup

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesSecurityConditionGroup } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesSecurityConditionGroup = {
  conditions: [
    {
      op: "ex",
      type: "trusted_source",
    },
  ],
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                       | [models.GetTeamFirewallConfigProjectsRulesSecurityConditions](../models/getteamfirewallconfigprojectsrulessecurityconditions.md)[] | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |