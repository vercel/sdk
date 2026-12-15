# ListTeamFirewallConfigsConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsConditionGroup = {
  conditions: [
    {
      op: "pre",
      type: "ruleset",
    },
  ],
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                       | [models.ListTeamFirewallConfigsSecurityResponse200Conditions](../models/listteamfirewallconfigssecurityresponse200conditions.md)[] | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |