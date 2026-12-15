# GetPageIntegrityConfigScriptApprovalRules

## Example Usage

```typescript
import { GetPageIntegrityConfigScriptApprovalRules } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: GetPageIntegrityConfigScriptApprovalRules = {
  rules: [
    {
      approvedRowCount: 87.09,
      createdAt: 9425.28,
      createdBy: "<value>",
      creator: {
        id: "<id>",
        type: "integration",
      },
      justification: "<value>",
      pattern: "<value>",
      reconciliationStatus: "<value>",
      scope: "all",
    },
  ],
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `rules`                                                                          | [models.GetPageIntegrityConfigRules](../models/getpageintegrityconfigrules.md)[] | :heavy_check_mark:                                                               | N/A                                                                              |