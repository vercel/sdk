# Defaults

A built-in default as surfaced by GET config, with its per-project state.

## Example Usage

```typescript
import { Defaults } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: Defaults = {
  disabled: false,
  id: "<id>",
  justification: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `disabled`         | *boolean*          | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `justification`    | *string*           | :heavy_check_mark: | N/A                |