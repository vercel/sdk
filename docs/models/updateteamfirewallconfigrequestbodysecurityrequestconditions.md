# UpdateTeamFirewallConfigRequestBodySecurityRequestConditions

## Example Usage

```typescript
import { UpdateTeamFirewallConfigRequestBodySecurityRequestConditions } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: UpdateTeamFirewallConfigRequestBodySecurityRequestConditions = {
  type: "geo_as_number",
  op: "sub",
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                                                                                                                               | [models.UpdateTeamFirewallConfigRequestBodySecurityRequestType](../models/updateteamfirewallconfigrequestbodysecurityrequesttype.md) | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `op`                                                                                                                                 | [models.UpdateTeamFirewallConfigRequestBodySecurityRequestOp](../models/updateteamfirewallconfigrequestbodysecurityrequestop.md)     | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |
| `neg`                                                                                                                                | *boolean*                                                                                                                            | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |
| `key`                                                                                                                                | *string*                                                                                                                             | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |
| `value`                                                                                                                              | *models.UpdateTeamFirewallConfigRequestBodySecurityRequest5Value*                                                                    | :heavy_minus_sign:                                                                                                                   | N/A                                                                                                                                  |