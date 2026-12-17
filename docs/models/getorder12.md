# GetOrder12

The order could not be processed right now. Wait a few seconds, then place the order again.

## Example Usage

```typescript
import { GetOrder12 } from "@vercel/sdk/models/getorderop.js";

let value: GetOrder12 = {
  code: "retry-later",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `code`             | *"retry-later"*    | :heavy_check_mark: | N/A                |