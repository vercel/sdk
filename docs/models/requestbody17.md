# RequestBody17

Remove an IP Blocking rule

## Example Usage

```typescript
import { RequestBody17 } from "@vercel/sdk/models/updateteamfirewallconfigbotprotection.js";

let value: RequestBody17 = {
  action: "ip.remove",
  id: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `action`           | *"ip.remove"*      | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `value`            | *null*             | :heavy_minus_sign: | N/A                |