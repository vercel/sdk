# ActivateTeamFirewallConfigChanges

## Example Usage

```typescript
import { ActivateTeamFirewallConfigChanges } from "@vercel/sdk/models/activateteamfirewallconfigop.js";

let value: ActivateTeamFirewallConfigChanges = {};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `creator`                                                                                  | [models.ActivateTeamFirewallConfigCreator](../models/activateteamfirewallconfigcreator.md) | :heavy_minus_sign:                                                                         | Who made the change. Unset on changes recorded without a creator.                          |