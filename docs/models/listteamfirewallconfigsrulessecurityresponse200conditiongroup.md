# ListTeamFirewallConfigsRulesSecurityResponse200ConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesSecurityResponse200ConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsRulesSecurityResponse200ConditionGroup = {
  conditions: [
    {
      op: "inc",
      type: "domain_environment",
    },
  ],
};
```

## Fields

| Field                                                                                                                                        | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                 | [models.ListTeamFirewallConfigsRulesSecurityResponse200Conditions](../models/listteamfirewallconfigsrulessecurityresponse200conditions.md)[] | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |