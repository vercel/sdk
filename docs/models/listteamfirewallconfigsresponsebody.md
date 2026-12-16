# ListTeamFirewallConfigsResponseBody

## Example Usage

```typescript
import { ListTeamFirewallConfigsResponseBody } from "@vercel/sdk/models/listteamfirewallconfigsresponsebody.js";

let value: ListTeamFirewallConfigsResponseBody = {
  active: {
    changes: [
      {},
    ],
    firewallEnabled: false,
    id: "<id>",
    ips: [],
    ownerId: "<id>",
    projectKey: "<value>",
    rules: [
      {
        action: {},
        active: true,
        conditionGroup: [
          {
            conditions: [],
          },
        ],
        id: "<id>",
        name: "<value>",
        valid: true,
        validationErrors: "<value>",
      },
    ],
    updatedAt: "1735634651411",
    version: 7327.3,
  },
  draft: {
    changes: [],
    firewallEnabled: false,
    id: "<id>",
    ips: [],
    ownerId: "<id>",
    projectKey: "<value>",
    rules: [],
    updatedAt: "1735626855982",
    version: 5798.03,
  },
  versions: [],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `active`                                                                                 | [models.ListTeamFirewallConfigsActive](../models/listteamfirewallconfigsactive.md)       | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `draft`                                                                                  | [models.ListTeamFirewallConfigsDraft](../models/listteamfirewallconfigsdraft.md)         | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `versions`                                                                               | [models.ListTeamFirewallConfigsVersions](../models/listteamfirewallconfigsversions.md)[] | :heavy_check_mark:                                                                       | N/A                                                                                      |