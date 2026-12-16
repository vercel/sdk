# UpdateTeamFirewallConfigRulesetsConditionGroup

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRulesetsConditionGroup } from "@vercel/sdk/models/updateteamfirewallconfigresponsebody.js";

let value: UpdateTeamFirewallConfigRulesetsConditionGroup = {
  conditions: [
    {
      op: "sub",
      type: "cookie",
    },
  ],
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                   | [models.UpdateTeamFirewallConfigRulesetsConditions](../models/updateteamfirewallconfigrulesetsconditions.md)[] | :heavy_check_mark:                                                                                             | N/A                                                                                                            |