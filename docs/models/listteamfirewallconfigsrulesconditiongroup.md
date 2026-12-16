# ListTeamFirewallConfigsRulesConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRulesConditionGroup = {
  conditions: [
    {
      op: "suf",
      type: "ruleset",
    },
  ],
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                           | [models.ListTeamFirewallConfigsRulesConditions](../models/listteamfirewallconfigsrulesconditions.md)[] | :heavy_check_mark:                                                                                     | N/A                                                                                                    |