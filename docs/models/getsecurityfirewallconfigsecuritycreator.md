# GetSecurityFirewallConfigSecurityCreator

Who made the change. Unset on changes recorded without a creator.

## Example Usage

```typescript
import { GetSecurityFirewallConfigSecurityCreator } from "@vercel/sdk/models/getsecurityfirewallconfigsecurityresponse200applicationjsonresponsebodydraftmanagedrulestrafficsourcesaction.js";

let value: GetSecurityFirewallConfigSecurityCreator = {
  id: "<id>",
  type: "app",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `id`                                                                                               | *string*                                                                                           | :heavy_check_mark:                                                                                 | The principal's ID; for an integration, its configuration ID.                                      |
| `type`                                                                                             | [models.GetSecurityFirewallConfigSecurityType](../models/getsecurityfirewallconfigsecuritytype.md) | :heavy_check_mark:                                                                                 | N/A                                                                                                |
| `name`                                                                                             | *string*                                                                                           | :heavy_minus_sign:                                                                                 | The display name of an app or integration creator, when available.                                 |