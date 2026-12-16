# ScriptApprovalRules

## Example Usage

```typescript
import { ScriptApprovalRules } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: ScriptApprovalRules = {
  rules: [
    {
      pattern: "<value>",
      justification: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `rules`                                                                          | [models.PutPageIntegrityConfigRules](../models/putpageintegrityconfigrules.md)[] | :heavy_check_mark:                                                               | N/A                                                                              |