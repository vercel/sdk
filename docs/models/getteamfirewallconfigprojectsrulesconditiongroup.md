# GetTeamFirewallConfigProjectsRulesConditionGroup

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsRulesConditionGroup } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsRulesConditionGroup = {
  conditions: [
    {
      op: "sub",
      type: "rate_limit_api_id",
    },
  ],
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                       | [models.GetTeamFirewallConfigProjectsRulesConditions](../models/getteamfirewallconfigprojectsrulesconditions.md)[] | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |