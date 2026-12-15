# ModifyTeamFirewallConfigDraftRequestBody5

Add a named condition

## Example Usage

```typescript
import { ModifyTeamFirewallConfigDraftRequestBody5 } from "@vercel/sdk/models/modifyteamfirewallconfigdraftbotprotection.js";

let value: ModifyTeamFirewallConfigDraftRequestBody5 = {
  action: "conditions.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

## Fields

| Field                                                                                                                                            | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`                                                                                                                                         | *"conditions.insert"*                                                                                                                            | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |
| `id`                                                                                                                                             | *null*                                                                                                                                           | :heavy_minus_sign:                                                                                                                               | N/A                                                                                                                                              |
| `value`                                                                                                                                          | [models.ModifyTeamFirewallConfigDraftRequestBodySecurityRequestValue](../models/modifyteamfirewallconfigdraftrequestbodysecurityrequestvalue.md) | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |