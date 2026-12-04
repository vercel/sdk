# PutFirewallConfigChanges

## Example Usage

```typescript
import { PutFirewallConfigChanges } from "@vercel/sdk/models/putfirewallconfigop.js";

let value: PutFirewallConfigChanges = {};
```

## Fields

| Field                                                                    | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `creator`                                                                | [models.PutFirewallConfigCreator](../models/putfirewallconfigcreator.md) | :heavy_minus_sign:                                                       | Who made the change. Unset on changes recorded without a creator.        |