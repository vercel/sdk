# UpdateFirewallConfigRequestBodySecurityRequest11Value

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBodySecurityRequest11Value } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBodySecurityRequest11Value = {
  hostname: "strong-cantaloupe.net",
  ip: "244.131.47.11",
  action: "challenge",
};
```

## Fields

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `hostname`                                                                                                                                     | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `ip`                                                                                                                                           | *string*                                                                                                                                       | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |
| `notes`                                                                                                                                        | *string*                                                                                                                                       | :heavy_minus_sign:                                                                                                                             | N/A                                                                                                                                            |
| `action`                                                                                                                                       | [models.UpdateFirewallConfigRequestBodySecurityRequest11ValueAction](../models/updatefirewallconfigrequestbodysecurityrequest11valueaction.md) | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |