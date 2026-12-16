# RejectPageIntegrityItemRequestBody2

## Example Usage

```typescript
import { RejectPageIntegrityItemRequestBody2 } from "@vercel/sdk/models/rejectpageintegrityitemop.js";

let value: RejectPageIntegrityItemRequestBody2 = {
  kind: "header",
  id: "<id>",
  hash: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `kind`             | *"header"*         | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `justification`    | *string*           | :heavy_minus_sign: | N/A                |
| `hash`             | *string*           | :heavy_check_mark: | N/A                |