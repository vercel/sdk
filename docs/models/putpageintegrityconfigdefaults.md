# PutPageIntegrityConfigDefaults

A built-in default as surfaced by GET config, with its per-project state.

## Example Usage

```typescript
import { PutPageIntegrityConfigDefaults } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigDefaults = {
  disabled: false,
  id: "<id>",
  justification: null,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `disabled`         | *boolean*          | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_check_mark: | N/A                |
| `justification`    | *string*           | :heavy_check_mark: | N/A                |