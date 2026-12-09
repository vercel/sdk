# PerimeterVersion

A committed perimeter version without its configuration.

## Example Usage

```typescript
import { PerimeterVersion } from "@vercel/sdk/models/perimeterversion.js";

let value: PerimeterVersion = {
  createdAt: "1714632021408",
  name: "<value>",
  operation: "create",
  version: 7607.8,
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `createdAt`                                          | *string*                                             | :heavy_check_mark:                                   | RFC 3339 timestamp of the version.                   |
| `createdBy`                                          | [models.CreatedBy](../models/createdby.md)           | :heavy_minus_sign:                                   | Present when a user authored the version.            |
| `description`                                        | *string*                                             | :heavy_minus_sign:                                   | A description of the change.                         |
| `name`                                               | *string*                                             | :heavy_check_mark:                                   | The perimeter name at this version.                  |
| `operation`                                          | [models.Operation](../models/operation.md)           | :heavy_check_mark:                                   | N/A                                                  |
| `sourceVersion`                                      | *number*                                             | :heavy_minus_sign:                                   | The version whose configuration a rollback restored. |
| `version`                                            | *number*                                             | :heavy_check_mark:                                   | N/A                                                  |