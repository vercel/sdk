# PutPageIntegrityConfigScriptApprovalRules

## Example Usage

```typescript
import { PutPageIntegrityConfigScriptApprovalRules } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigScriptApprovalRules = {
  reconciliation: [],
  rules: [
    {
      approvedRowCount: 1378.6,
      createdAt: 394.32,
      createdBy: "<value>",
      creator: {
        id: "<id>",
        type: "system",
      },
      justification: "<value>",
      pattern: "<value>",
      reconciliationStatus: "<value>",
      scope: "preview",
    },
  ],
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `reconciliation`                                                                                 | [models.Reconciliation](../models/reconciliation.md)[]                                           | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `rules`                                                                                          | [models.PutPageIntegrityConfigSecurityRules](../models/putpageintegrityconfigsecurityrules.md)[] | :heavy_check_mark:                                                                               | N/A                                                                                              |