# RequestBody13

Remove a custom rule

## Example Usage

```typescript
import { RequestBody13 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody13 = {
  action: "rules.remove",
  id: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `action`           | *"rules.remove"*   | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `value`            | *string*           | :heavy_minus_sign: | N/A                |