# ListTeamFirewallConfigsChanges

## Example Usage

```typescript
import { ListTeamFirewallConfigsChanges } from "@vercel/sdk/models/listteamfirewallconfigssecurityowasp.js";

let value: ListTeamFirewallConfigsChanges = {};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `creator`                                                                            | [models.ListTeamFirewallConfigsCreator](../models/listteamfirewallconfigscreator.md) | :heavy_minus_sign:                                                                   | Who made the change. Unset on changes recorded without a creator.                    |