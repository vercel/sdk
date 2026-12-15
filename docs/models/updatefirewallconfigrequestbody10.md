# UpdateFirewallConfigRequestBody10

Enable Firewall

## Example Usage

```typescript
import { UpdateFirewallConfigRequestBody10 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: UpdateFirewallConfigRequestBody10 = {
  action: "firewallEnabled",
  value: false,
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `action`            | *"firewallEnabled"* | :heavy_check_mark:  | N/A                 |
| `id`                | *string*            | :heavy_minus_sign:  | N/A                 |
| `value`             | *boolean*           | :heavy_check_mark:  | N/A                 |