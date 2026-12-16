# GetPageIntegrityConfigRules

## Example Usage

```typescript
import { GetPageIntegrityConfigRules } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: GetPageIntegrityConfigRules = {
  approvedRowCount: 9682.12,
  createdAt: 7463.57,
  createdBy: "<value>",
  creator: {
    id: "<id>",
    type: "integration",
  },
  justification: "<value>",
  pattern: "<value>",
  reconciliationStatus: "<value>",
  scope: "preview",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `approvedRowCount`                                                                 | *number*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `createdAt`                                                                        | *number*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `createdBy`                                                                        | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `creator`                                                                          | [models.GetPageIntegrityConfigCreator](../models/getpageintegrityconfigcreator.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `justification`                                                                    | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `pattern`                                                                          | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `reconciliationStatus`                                                             | *string*                                                                           | :heavy_check_mark:                                                                 | N/A                                                                                |
| `scope`                                                                            | [models.GetPageIntegrityConfigScope](../models/getpageintegrityconfigscope.md)     | :heavy_check_mark:                                                                 | N/A                                                                                |