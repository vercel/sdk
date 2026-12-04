# GetFirewallConfigChanges

## Example Usage

```typescript
import { GetFirewallConfigChanges } from "@vercel/sdk/models/getfirewallconfigop.js";

let value: GetFirewallConfigChanges = {};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `creator`                                                                | [models.GetFirewallConfigCreator](../models/getfirewallconfigcreator.md) | :heavy_minus_sign:                                                       | Who made the change. Unset on changes recorded without a creator.        |