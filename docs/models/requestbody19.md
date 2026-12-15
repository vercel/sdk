# RequestBody19

Remove an IP Blocking rule

## Example Usage

```typescript
import { RequestBody19 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody19 = {
  action: "ip.remove",
  id: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `action`           | *"ip.remove"*      | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `value`            | *string*           | :heavy_minus_sign: | N/A                |