# ModifyTeamFirewallConfigDraftRequest

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequest } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequest = {
  configVersion: "<value>",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
  requestBody: {
    action: "conditions.update",
    id: "<id>",
    value: {
      name: "<value>",
      active: false,
      conditionGroup: [],
    },
  },
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              | Example                                                  |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `configVersion`                                          | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |                                                          |
| `teamId`                                                 | *string*                                                 | :heavy_minus_sign:                                       | The Team identifier to perform the request on behalf of. | team_1a2b3c4d5e6f7g8h9i0j1k2l                            |
| `slug`                                                   | *string*                                                 | :heavy_minus_sign:                                       | The Team slug to perform the request on behalf of.       | my-team-url-slug                                         |
| `requestBody`                                            | *models.ModifyTeamFirewallConfigDraftRequestBody*        | :heavy_check_mark:                                       | N/A                                                      |                                                          |