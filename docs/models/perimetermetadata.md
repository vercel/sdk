# PerimeterMetadata

Perimeter identity and version metadata.

## Example Usage

```typescript
import { PerimeterMetadata } from "@vercel/sdk/models/perimetermetadata.js";

let value: PerimeterMetadata = {
  createdAt: "1716172495989",
  id: "pmtr_a1b2c3d4e5f6g7h8i9j0k1l2m3n4",
  name: "payments-prod",
  ownerId: "<id>",
  version: 8235.83,
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            | Example                                                                |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `createdAt`                                                            | *string*                                                               | :heavy_check_mark:                                                     | RFC 3339 timestamp of the current version.                             |                                                                        |
| `id`                                                                   | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    | pmtr_a1b2c3d4e5f6g7h8i9j0k1l2m3n4                                      |
| `name`                                                                 | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    | payments-prod                                                          |
| `ownerId`                                                              | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |                                                                        |
| `version`                                                              | *number*                                                               | :heavy_check_mark:                                                     | The current version. Every configuration change creates a new version. |                                                                        |