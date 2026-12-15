# RequestBody26

Update log headers configuration

## Example Usage

```typescript
import { RequestBody26 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody26 = {
  action: "logHeaders.update",
  value: [],
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `action`                                                       | *"logHeaders.update"*                                          | :heavy_check_mark:                                             | N/A                                                            |
| `id`                                                           | *string*                                                       | :heavy_minus_sign:                                             | N/A                                                            |
| `value`                                                        | *models.UpdateFirewallConfigRequestBodySecurityRequest26Value* | :heavy_check_mark:                                             | N/A                                                            |