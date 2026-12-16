# GetTeamFirewallConfigChanges

## Example Usage

```typescript
import { GetTeamFirewallConfigChanges } from "@vercel/sdk/models/getteamfirewallconfigop.js";

let value: GetTeamFirewallConfigChanges = {};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `creator`                                                                        | [models.GetTeamFirewallConfigCreator](../models/getteamfirewallconfigcreator.md) | :heavy_minus_sign:                                                               | Who made the change. Unset on changes recorded without a creator.                |