# ListTeamFirewallConfigsSecurityConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsSecurityConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsSecurityConditionGroup = {
  conditions: [
    {
      op: "gte",
      type: "geo_country",
    },
  ],
};
```

## Fields

| Field                                                                                                                                                                                    | Type                                                                                                                                                                                     | Required                                                                                                                                                                                 | Description                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                                                             | [models.ListTeamFirewallConfigsSecurityResponse200ApplicationJSONResponseBodyConditions](../models/listteamfirewallconfigssecurityresponse200applicationjsonresponsebodyconditions.md)[] | :heavy_check_mark:                                                                                                                                                                       | N/A                                                                                                                                                                                      |