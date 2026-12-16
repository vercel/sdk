# RequestBody16

Update log headers configuration

## Example Usage

```typescript
import { RequestBody16 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody16 = {
  action: "logHeaders.update",
  value: "<value>",
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `action`                                                       | *"logHeaders.update"*                                          | :heavy_check_mark:                                             | N/A                                                            |
| `id`                                                           | *null*                                                         | :heavy_minus_sign:                                             | N/A                                                            |
| `value`                                                        | *models.UpdateFirewallConfigRequestBodySecurityRequest16Value* | :heavy_check_mark:                                             | N/A                                                            |