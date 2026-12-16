# UpdateTeamFirewallConfigRequestBodySecurityConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityConditions } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityConditions = {
  type: "path",
  op: "inc",
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                                 | [models.UpdateTeamFirewallConfigRequestBodySecurityType](../models/updateteamfirewallconfigrequestbodysecuritytype.md) | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `op`                                                                                                                   | [models.UpdateTeamFirewallConfigRequestBodySecurityOp](../models/updateteamfirewallconfigrequestbodysecurityop.md)     | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |
| `neg`                                                                                                                  | *boolean*                                                                                                              | :heavy_minus_sign:                                                                                                     | N/A                                                                                                                    |
| `key`                                                                                                                  | *string*                                                                                                               | :heavy_minus_sign:                                                                                                     | N/A                                                                                                                    |
| `value`                                                                                                                | *models.UpdateTeamFirewallConfigRequestBodySecurityRequest2Value*                                                      | :heavy_minus_sign:                                                                                                     | N/A                                                                                                                    |