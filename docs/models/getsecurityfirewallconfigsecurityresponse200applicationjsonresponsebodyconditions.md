# GetSecurityFirewallConfigSecurityResponse200ApplicationJSONResponseBodyConditions

## Example Usage

```typescript
import {
  GetSecurityFirewallConfigSecurityResponse200ApplicationJSONResponseBodyConditions,
} from "@vercel/sdk/models/getsecurityfirewallconfigsecurityresponse200applicationjsonresponsebodydraftmanagedrulestrafficsourcesaction.js";

let value:
  GetSecurityFirewallConfigSecurityResponse200ApplicationJSONResponseBodyConditions =
    {
      op: "ex",
      type: "geo_as_number",
    };
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `key`                                                                                                                    | *string*                                                                                                                 | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `neg`                                                                                                                    | *boolean*                                                                                                                | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |
| `op`                                                                                                                     | [models.GetSecurityFirewallConfigSecurityOp](../models/getsecurityfirewallconfigsecurityop.md)                           | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `type`                                                                                                                   | [models.GetSecurityFirewallConfigSecurityResponse200Type](../models/getsecurityfirewallconfigsecurityresponse200type.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |
| `value`                                                                                                                  | *models.GetSecurityFirewallConfigSecurityValue*                                                                          | :heavy_minus_sign:                                                                                                       | N/A                                                                                                                      |