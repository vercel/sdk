# ListTeamFirewallConfigsSecurityResponseCreator

Who made the change. Unset on changes recorded without a creator.

## Example Usage

```typescript
import { ListTeamFirewallConfigsSecurityResponseCreator } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value: ListTeamFirewallConfigsSecurityResponseCreator = {
  id: "<id>",
  type: "app",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                           | *string*                                                                                                       | :heavy_check_mark:                                                                                             | The principal's ID; for an integration, its configuration ID.                                                  |
| `type`                                                                                                         | [models.ListTeamFirewallConfigsSecurityResponseType](../models/listteamfirewallconfigssecurityresponsetype.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `name`                                                                                                         | *string*                                                                                                       | :heavy_minus_sign:                                                                                             | The display name of an app or integration creator, when available.                                             |