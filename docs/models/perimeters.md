# Perimeters

## Example Usage

```typescript
import { Perimeters } from "@vercel/sdk/models/listperimetersop.js";

let value: Perimeters = {
  metadata: {
    createdAt: "1730603965899",
    id: "pmtr_a1b2c3d4e5f6g7h8i9j0k1l2m3n4",
    name: "payments-prod",
    ownerId: "<id>",
    version: 4598.27,
  },
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `metadata`                                                 | [models.PerimeterMetadata](../models/perimetermetadata.md) | :heavy_check_mark:                                         | Perimeter identity and version metadata.                   |