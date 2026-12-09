# Policy1

Blocks all egress.

## Example Usage

```typescript
import { Policy1 } from "@vercel/sdk/models/perimeter.js";

let value: Policy1 = {
  denied: {},
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `denied`              | Record<string, *any*> | :heavy_check_mark:    | N/A                   |