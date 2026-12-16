# PutPageIntegrityConfigSecurityRules

## Example Usage

```typescript
import { PutPageIntegrityConfigSecurityRules } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigSecurityRules = {
  approvedRowCount: 4156.78,
  createdAt: 8789.03,
  createdBy: "<value>",
  creator: {
    id: "<id>",
    type: "system",
  },
  justification: "<value>",
  pattern: "<value>",
  reconciliationStatus: "<value>",
  scope: "all",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `approvedRowCount`                                                                             | *number*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `createdAt`                                                                                    | *number*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `createdBy`                                                                                    | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `creator`                                                                                      | [models.PutPageIntegrityConfigCreator](../models/putpageintegrityconfigcreator.md)             | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `justification`                                                                                | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `pattern`                                                                                      | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `reconciliationStatus`                                                                         | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `scope`                                                                                        | [models.PutPageIntegrityConfigSecurityScope](../models/putpageintegrityconfigsecurityscope.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |