# UpdateTeamFirewallConfigRequestBodySecurityRequestConditionGroup

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityRequestConditionGroup } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityRequestConditionGroup = {
  conditions: [
    {
      type: "user_agent",
      op: "gt",
    },
  ],
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                       | [models.UpdateTeamFirewallConfigRequestBodySecurityRequestConditions](../models/updateteamfirewallconfigrequestbodysecurityrequestconditions.md)[] | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |