# ListTeamFirewallConfigsRulesSecurityConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesSecurityConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsRulesSecurityConditionGroup = {
  conditions: [
    {
      op: "neq",
      type: "geo_as_number",
    },
  ],
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                           | [models.ListTeamFirewallConfigsRulesSecurityConditions](../models/listteamfirewallconfigsrulessecurityconditions.md)[] | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |