# GetSecurityFirewallConfigChanges

## Example Usage

```typescript
import { GetSecurityFirewallConfigChanges } from "@vercel/sdk/models/getsecurityfirewallconfigsecuritymanagedrules.js";

let value: GetSecurityFirewallConfigChanges = {};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `creator`                                                                                | [models.GetSecurityFirewallConfigCreator](../models/getsecurityfirewallconfigcreator.md) | :heavy_minus_sign:                                                                       | Who made the change. Unset on changes recorded without a creator.                        |