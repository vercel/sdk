# GetTeamFirewallConfigProjectsConditionGroup

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsConditionGroup } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsConditionGroup = {
  conditions: [
    {
      op: "sub",
      type: "geo_continent",
    },
  ],
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                             | [models.GetTeamFirewallConfigProjectsSecurityConditions](../models/getteamfirewallconfigprojectssecurityconditions.md)[] | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |