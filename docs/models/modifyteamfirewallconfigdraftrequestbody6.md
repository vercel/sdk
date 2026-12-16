# ModifyTeamFirewallConfigDraftRequestBody6

Update a named condition

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody6 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody6 = {
  action: "conditions.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                                                           | *"conditions.update"*                                                                                                                              | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `id`                                                                                                                                               | *string*                                                                                                                                           | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |
| `value`                                                                                                                                            | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequest6Value](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequest6value.md) | :heavy_check_mark:                                                                                                                                 | N/A                                                                                                                                                |