# RequestBody14

Reorder a custom rule

## Example Usage

```typescript
import { RequestBody14 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody14 = {
  action: "rules.priority",
  id: "<id>",
  value: 3740.8,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `action`           | *"rules.priority"* | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `value`            | *number*           | :heavy_check_mark: | N/A                |