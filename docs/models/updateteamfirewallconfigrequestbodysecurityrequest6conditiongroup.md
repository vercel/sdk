# UpdateTeamFirewallConfigRequestBodySecurityRequest6ConditionGroup

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityRequest6ConditionGroup } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityRequest6ConditionGroup = {
  conditions: [
    {
      type: "protocol",
      op: "lt",
    },
  ],
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                         | [models.UpdateTeamFirewallConfigRequestBodySecurityRequest6Conditions](../models/updateteamfirewallconfigrequestbodysecurityrequest6conditions.md)[] | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |