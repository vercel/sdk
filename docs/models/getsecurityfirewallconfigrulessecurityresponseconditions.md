# GetSecurityFirewallConfigRulesSecurityResponseConditions

## Example Usage

```typescript
import { GetSecurityFirewallConfigRulesSecurityResponseConditions } from "@vercel/sdk/models/getsecurityfirewallconfigrulesetssecurityresponse200logheaders.js";

let value: GetSecurityFirewallConfigRulesSecurityResponseConditions = {
  op: "sub",
  type: "path",
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `key`                                                                                                                        | *string*                                                                                                                     | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `neg`                                                                                                                        | *boolean*                                                                                                                    | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `op`                                                                                                                         | [models.GetSecurityFirewallConfigRulesSecurityResponseOp](../models/getsecurityfirewallconfigrulessecurityresponseop.md)     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `type`                                                                                                                       | [models.GetSecurityFirewallConfigRulesSecurityResponseType](../models/getsecurityfirewallconfigrulessecurityresponsetype.md) | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `value`                                                                                                                      | *models.GetSecurityFirewallConfigRulesSecurityResponseValue*                                                                 | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |