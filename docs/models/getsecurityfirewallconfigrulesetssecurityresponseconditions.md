# GetSecurityFirewallConfigRulesetsSecurityResponseConditions

## Example Usage

```typescript
import { GetSecurityFirewallConfigRulesetsSecurityResponseConditions } from "@vercel/sdk/models/getsecurityfirewallconfigsecurityresponse200applicationjsonresponsebodydraftmanagedrulestrafficsourcesaction.js";

let value: GetSecurityFirewallConfigRulesetsSecurityResponseConditions = {
  op: "sub",
  type: "response_code",
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                                              | *string*                                                                                                                           | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `neg`                                                                                                                              | *boolean*                                                                                                                          | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |
| `op`                                                                                                                               | [models.GetSecurityFirewallConfigRulesetsSecurityResponseOp](../models/getsecurityfirewallconfigrulesetssecurityresponseop.md)     | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `type`                                                                                                                             | [models.GetSecurityFirewallConfigRulesetsSecurityResponseType](../models/getsecurityfirewallconfigrulesetssecurityresponsetype.md) | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `value`                                                                                                                            | *models.GetSecurityFirewallConfigRulesetsSecurityResponseValue*                                                                    | :heavy_minus_sign:                                                                                                                 | N/A                                                                                                                                |