# ListTeamFirewallConfigsRulesetsSecurityResponseConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesetsSecurityResponseConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigsresponsebody.js";

let value: ListTeamFirewallConfigsRulesetsSecurityResponseConditionGroup = {
  conditions: [
    {
      op: "nex",
      type: "method",
    },
  ],
};
```

## Fields

| Field                                                                                                                                        | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                 | [models.ListTeamFirewallConfigsRulesetsSecurityResponseConditions](../models/listteamfirewallconfigsrulesetssecurityresponseconditions.md)[] | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |