# GetTeamFirewallConfigProjectsCreator

Who made the change. Unset on changes recorded without a creator.

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsCreator } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsCreator = {
  id: "<id>",
  type: "system",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `id`                                                                                       | *string*                                                                                   | :heavy_check_mark:                                                                         | The principal's ID; for an integration, its configuration ID.                              |
| `type`                                                                                     | [models.GetTeamFirewallConfigProjectsType](../models/getteamfirewallconfigprojectstype.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `name`                                                                                     | *string*                                                                                   | :heavy_minus_sign:                                                                         | The display name of an app or integration creator, when available.                         |