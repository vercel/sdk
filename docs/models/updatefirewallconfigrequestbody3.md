# UpdateFirewallConfigRequestBody3

Enable Firewall

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody3 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody3 = {
  action: "firewallEnabled",
  value: false,
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `action`            | *"firewallEnabled"* | :heavy_check_mark:  | N/A                 |
| `id`                | *null*              | :heavy_minus_sign:  | N/A                 |
| `value`             | *boolean*           | :heavy_check_mark:  | N/A                 |