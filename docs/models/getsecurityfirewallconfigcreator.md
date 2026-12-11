# GetSecurityFirewallConfigCreator

Who made the change. Unset on changes recorded without a creator.

## Example Usage

```typescript
import { GetSecurityFirewallConfigCreator } from "@vercel/sdk/models/getsecurityfirewallconfigsecurityresponse200applicationjsonresponsebodydraftmanagedrulestrafficsourcesaction.js";

let value: GetSecurityFirewallConfigCreator = {
  id: "<id>",
  type: "project",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | The principal's ID; for an integration, its configuration ID.                      |
| `type`                                                                             | [models.GetSecurityFirewallConfigType](../models/getsecurityfirewallconfigtype.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `name`                                                                             | *string*                                                                           | :heavy_minus_sign:                                                                 | The display name of an app or integration creator, when available.                 |