# ModifyTeamFirewallConfigDraftRequestBodyConditions

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBodyConditions } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBodyConditions = {
  type: "bot_category",
  op: "sub",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                           | [models.ModifyTeamFirewallConfigDraftRequestBodyType](../models/modifyteamfirewallconfigdraftrequestbodytype.md) | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `op`                                                                                                             | [models.ModifyTeamFirewallConfigDraftRequestBodyOp](../models/modifyteamfirewallconfigdraftrequestbodyop.md)     | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `neg`                                                                                                            | *boolean*                                                                                                        | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `key`                                                                                                            | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `value`                                                                                                          | *models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest1Value*                                           | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |