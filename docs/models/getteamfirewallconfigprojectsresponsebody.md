# GetTeamFirewallConfigProjectsResponseBody

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsResponseBody } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsResponseBody = {
  avatarUrl: "https://aching-backbone.biz",
  config: {
    changes: [
      {},
    ],
    firewallEnabled: true,
    id: "<id>",
    ips: [
      {
        action: "log",
        hostname: "salty-laughter.net",
        id: "<id>",
        ip: "213f:8b91:bb6c:7ec9:d31e:d5ab:14bd:8dfe",
      },
    ],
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
    updatedAt: "1735660612603",
    version: 7114.13,
  },
  id: "<id>",
  name: "<value>",
  slug: "<value>",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `avatarDarkModeUrl`                                                                            | *string*                                                                                       | :heavy_minus_sign:                                                                             | N/A                                                                                            |
| `avatarUrl`                                                                                    | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `config`                                                                                       | [models.GetTeamFirewallConfigProjectsConfig](../models/getteamfirewallconfigprojectsconfig.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `id`                                                                                           | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `name`                                                                                         | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `slug`                                                                                         | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |