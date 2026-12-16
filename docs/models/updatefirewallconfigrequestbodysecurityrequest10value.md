# UpdateFirewallConfigRequestBodySecurityRequest10Value

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBodySecurityRequest10Value } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBodySecurityRequest10Value = {
  hostname: "political-heartbeat.com",
  ip: "179.84.93.100",
  action: "bypass",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `hostname`                                                                                                                                     | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `ip`                                                                                                                                           | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `notes`                                                                                                                                        | *string*                                                                                                                                       | :heavy_minus_sign:                                                                                                                             | N/A                                                                                                                                            |
| `action`                                                                                                                                       | [models.UpdateFirewallConfigRequestBodySecurityRequest10ValueAction](../models/updatefirewallconfigrequestbodysecurityrequest10valueaction.md) | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |