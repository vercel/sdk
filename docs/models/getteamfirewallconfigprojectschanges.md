# GetTeamFirewallConfigProjectsChanges

## Example Usage

```typescript
import { GetTeamFirewallConfigProjectsChanges } from "@vercel/sdk/models/getteamfirewallconfigprojectsop.js";

let value: GetTeamFirewallConfigProjectsChanges = {};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `creator`                                                                                        | [models.GetTeamFirewallConfigProjectsCreator](../models/getteamfirewallconfigprojectscreator.md) | :heavy_minus_sign:                                                                               | Who made the change. Unset on changes recorded without a creator.                                |