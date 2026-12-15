# UpdateTeamFirewallConfigRequestBodySecurityConditionGroup

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityConditionGroup } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityConditionGroup = {
  conditions: [
    {
      type: "ip_address",
      op: "nex",
    },
  ],
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                                         | [models.UpdateTeamFirewallConfigRequestBodySecurityConditions](../models/updateteamfirewallconfigrequestbodysecurityconditions.md)[] | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |