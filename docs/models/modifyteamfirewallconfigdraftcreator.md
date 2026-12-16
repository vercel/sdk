# ModifyTeamFirewallConfigDraftCreator

Who made the change. Unset on changes recorded without a creator.

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftCreator } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftCreator = {
  id: "<id>",
  type: "integration",
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `id`                                                                                       | *string*                                                                                   | :heavy_check_mark:                                                                         | The principal's ID; for an integration, its configuration ID.                              |
| `type`                                                                                     | [models.ModifyTeamFirewallConfigDraftType](../models/modifyteamfirewallconfigdrafttype.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `name`                                                                                     | *string*                                                                                   | :heavy_minus_sign:                                                                         | The display name of an app or integration creator, when available.                         |