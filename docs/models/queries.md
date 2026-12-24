# Queries

Each statement's command tag and row count. Query text and results are never recorded.

## Example Usage

```typescript
import { Queries } from "@vercel/sdk/models/usereventpayload320refreshperiod.js";

let value: Queries = {
  command: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `command`          | *string*           | :heavy_check_mark: | N/A                |
| `rowCount`         | *number*           | :heavy_minus_sign: | N/A                |