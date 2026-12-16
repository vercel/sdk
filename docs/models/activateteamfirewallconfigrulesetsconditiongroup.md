# ActivateTeamFirewallConfigRulesetsConditionGroup

## Example Usage

```typescript
import { ActivateTeamFirewallConfigRulesetsConditionGroup } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigRulesetsConditionGroup = {
  conditions: [
    {
      op: "re",
      type: "geo_as_number",
    },
  ],
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                       | [models.ActivateTeamFirewallConfigRulesetsConditions](../models/activateteamfirewallconfigrulesetsconditions.md)[] | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |