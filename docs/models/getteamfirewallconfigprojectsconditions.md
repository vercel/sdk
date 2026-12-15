# GetTeamFirewallConfigProjectsConditions

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsConditions } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsConditions = {
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          op: "sub",
          type: "geo_continent",
        },
      ],
    },
  ],
  id: "<id>",
  name: "<value>",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `active`                                                                                                         | *boolean*                                                                                                        | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `conditionGroup`                                                                                                 | [models.GetTeamFirewallConfigProjectsConditionGroup](../models/getteamfirewallconfigprojectsconditiongroup.md)[] | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `description`                                                                                                    | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `id`                                                                                                             | *string*                                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `name`                                                                                                           | *string*                                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |