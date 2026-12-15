# UpdateTeamFirewallConfigRequestBodyConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodyConditions } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodyConditions = {
  type: "method",
  op: "nex",
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `type`                                                                                                 | [models.UpdateTeamFirewallConfigRequestBodyType](../models/updateteamfirewallconfigrequestbodytype.md) | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `op`                                                                                                   | [models.UpdateTeamFirewallConfigRequestBodyOp](../models/updateteamfirewallconfigrequestbodyop.md)     | :heavy_check_mark:                                                                                     | N/A                                                                                                    |
| `neg`                                                                                                  | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `key`                                                                                                  | *string*                                                                                               | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |
| `value`                                                                                                | *models.UpdateTeamFirewallConfigRequestBodySecurityRequest1Value*                                      | :heavy_minus_sign:                                                                                     | N/A                                                                                                    |