# GetSecurityFirewallConfigRulesConditions

## Example Usage

```typescript
import { GetSecurityFirewallConfigRulesConditions } from "@vercel/sdk/models/getsecurityfirewallconfigsecurityresponse200applicationjsonresponsebodydraftmanagedrulestrafficsourcesaction.js";

let value: GetSecurityFirewallConfigRulesConditions = {
  op: "ninc",
  type: "ja4_digest",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `key`                                                                                        | *string*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `neg`                                                                                        | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `op`                                                                                         | [models.GetSecurityFirewallConfigRulesOp](../models/getsecurityfirewallconfigrulesop.md)     | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `type`                                                                                       | [models.GetSecurityFirewallConfigRulesType](../models/getsecurityfirewallconfigrulestype.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `value`                                                                                      | *models.GetSecurityFirewallConfigRulesValue*                                                 | :heavy_minus_sign:                                                                           | N/A                                                                                          |